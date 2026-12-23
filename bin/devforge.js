#!/usr/bin/env node
import { parseArgs, readStdinIfPiped } from '../src/cli/args.js';
import { createFormatter, formatOutputValue } from '../src/cli/output.js';
import { renderHelp, runCatalogCommand } from '../src/cli/help.js';
import { handleTextCommand } from '../src/cli/commandsText.js';
import { handleDataCommand } from '../src/cli/commandsData.js';
import { handleCryptoCommand } from '../src/cli/commandsCrypto.js';
import { handleColorCommand } from '../src/cli/commandsColor.js';
import { handleMiscCommand } from '../src/cli/commandsMisc.js';
import { startServer } from '../src/server.js';

async function main() {
  const { positionals, flags } = parseArgs(process.argv.slice(2));
  const [cmd = 'help', ...rest] = positionals;
  const fmt = createFormatter();

  if (cmd === 'help' || flags.help || flags.h) {
    console.log(renderHelp());
    return;
  }
  if (cmd === 'list' || cmd === 'search') {
    console.log(runCatalogCommand(cmd, rest));
    return;
  }
  if (cmd === 'serve') {
    const port = Number(flags.port ?? process.env.PORT ?? 4173);
    const { url, close } = await startServer({ port });
    console.log(`${fmt.green('devforge web app running at')} ${fmt.cyan(url)}`);
    console.log(fmt.dim('Press Ctrl+C to stop.'));
    const shutdown = async () => {
      await close();
      process.exit(0);
    };
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
    return;
  }

  const stdin = await readStdinIfPiped();
  const handlers = [
    () => handleTextCommand(cmd, rest, flags, stdin),
    () => handleDataCommand(cmd, rest, flags, stdin),
    () => handleCryptoCommand(cmd, rest, flags, stdin),
    () => handleColorCommand(cmd, rest),
    () => handleMiscCommand(cmd, rest, flags),
  ];

  for (const run of handlers) {
    const result = run();
    if (result !== undefined) {
      console.log(formatOutputValue(result));
      return;
    }
  }

  console.error(`${fmt.red('Unknown command:')} ${cmd}\nRun "devforge help" for usage.`);
  process.exitCode = 1;
}

main().catch((err) => {
  const fmt = createFormatter({ stream: process.stderr });
  const label = err?.code ? `${err.code}: ` : '';
  console.error(`${fmt.red('Error:')} ${label}${err?.message ?? err}`);
  process.exitCode = 1;
});
