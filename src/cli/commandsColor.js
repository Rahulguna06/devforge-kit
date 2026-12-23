import { ToolboxError } from '../core/errors.js';
import { convertColor } from '../tools/colorSpace.js';
import { checkContrast } from '../tools/wcag.js';
import { generatePalettes } from '../tools/palette.js';

export function handleColorCommand(cmd, positionals) {
  if (cmd === 'color') {
    const value = positionals[0];
    if (!value) throw new ToolboxError('MISSING_INPUT', 'Usage: devforge color <hex|rgb>');
    return convertColor(value);
  }
  if (cmd === 'contrast') {
    const [fg, bg] = positionals;
    if (!fg || !bg) throw new ToolboxError('MISSING_INPUT', 'Usage: devforge contrast <foreground> <background>');
    return checkContrast(fg, bg);
  }
  if (cmd === 'palette') {
    const value = positionals[0];
    if (!value) throw new ToolboxError('MISSING_INPUT', 'Usage: devforge palette <hex|rgb>');
    return generatePalettes(value);
  }
  return undefined;
}
