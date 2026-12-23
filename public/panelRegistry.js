import { buildDataPanels } from './panelsData.js';
import { buildTextPanels } from './panelsText.js';
import { buildCryptoPanels } from './panelsCrypto.js';
import { buildColorPanels } from './panelsColor.js';
import { buildTimeDevPanels } from './panelsTimeDev.js';

export function createPanelMap(onToast) {
  return {
    ...buildDataPanels(onToast),
    ...buildTextPanels(onToast),
    ...buildCryptoPanels(onToast),
    ...buildColorPanels(onToast),
    ...buildTimeDevPanels(onToast),
  };
}
