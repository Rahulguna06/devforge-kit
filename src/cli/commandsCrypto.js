import { ToolboxError } from '../core/errors.js';
import { encodeBase64, encodeBase64Url, decodeBase64 } from '../tools/base64.js';
import { decodeJwt } from '../tools/jwt.js';
import { sha256Hex, fnv1a32Hex } from '../tools/hash.js';
import { generateUuidBatch } from '../tools/uuid.js';
import { generatePassword, generatePassphrase } from '../tools/password.js';

export function handleCryptoCommand(cmd, positionals, flags, stdin) {
  if (cmd === 'base64') {
    const sub = positionals[0] ?? 'encode';
    const raw = positionals[1] === '-' || positionals[1] === undefined ? stdin : positionals[1];
    if (sub === 'encode') return flags.url ? encodeBase64Url(raw) : encodeBase64(raw);
    if (sub === 'decode') return decodeBase64(raw);
    throw new ToolboxError('UNKNOWN_SUBCOMMAND', `Unknown base64 subcommand: ${sub}`);
  }
  if (cmd === 'jwt') {
    const token = positionals[0] || stdin.trim();
    if (!token) throw new ToolboxError('MISSING_INPUT', 'Provide a JWT token to decode');
    return decodeJwt(token);
  }
  if (cmd === 'hash') {
    const raw = positionals[0] === '-' || positionals[0] === undefined ? stdin : positionals.join(' ');
    return { sha256: sha256Hex(raw), fnv1a32: fnv1a32Hex(raw) };
  }
  if (cmd === 'uuid') {
    const count = Number(flags.count ?? positionals[0] ?? 1);
    return generateUuidBatch(Number.isFinite(count) ? count : 1).join('\n');
  }
  if (cmd === 'password') {
    const length = Number(flags.length ?? positionals[0] ?? 20);
    return generatePassword({ length, symbols: flags['no-symbols'] ? false : true });
  }
  if (cmd === 'passphrase') {
    const words = Number(flags.words ?? positionals[0] ?? 4);
    return generatePassphrase({ words });
  }
  return undefined;
}
