import { convertColor } from '/src/tools/colorSpace.js';
import { checkContrast } from '/src/tools/wcag.js';
import { generateColorScale, pickAccessibleTextColor } from '/src/tools/colorRamp.js';
import { generatePalettes } from '/src/tools/palette.js';
import { el, createOutputCard, createErrorSlot } from './ui.js';

export function buildColorPanels(onToast) {
  return {
    'color-convert'(root) {
      const picker = el('input', { type: 'color', value: '#38bdf8' });
      const text = el('input', { type: 'text', value: '#38bdf8' });
      const err = createErrorSlot();
      const out = createOutputCard('Color Formats & Palettes', '', onToast);
      const scaleRow = el('div', { className: 'swatch-row' });

      const render = (val) => {
        err.clear();
        try {
          const info = convertColor(val);
          picker.value = info.hex;
          out.setOutput({ ...info, palettes: generatePalettes(info.hex) });
          scaleRow.replaceChildren(
            ...generateColorScale(info.hex).map((s) =>
              el('div', {
                className: 'swatch',
                style: `background:${s.hex};color:${s.textColor}`,
                textContent: `${s.step}\n${s.hex}`,
                onClick: async () => {
                  await navigator.clipboard?.writeText(s.hex).catch(() => {});
                  onToast(`Copied ${s.hex}`);
                },
              }),
            ),
          );
        } catch (e) {
          err.show(e);
        }
      };

      picker.addEventListener('input', () => { text.value = picker.value; render(picker.value); });
      text.addEventListener('input', () => render(text.value));

      root.append(
        el('div', { className: 'card' }, [
          el('div', { className: 'grid-2' }, [
            el('div', {}, [el('label', { className: 'field-label', textContent: 'Color Picker' }), picker]),
            el('div', {}, [el('label', { className: 'field-label', textContent: 'HEX or RGB' }), text]),
          ]),
          err.box,
          scaleRow,
        ]),
        out.card,
      );
      render(text.value);
    },

    'wcag-contrast'(root) {
      const fg = el('input', { type: 'color', value: '#f8fafc' });
      const bg = el('input', { type: 'color', value: '#0f172a' });
      const sample = el('div', { className: 'contrast-preview', textContent: 'The quick brown fox jumps over the lazy dog — 18px Bold' });
      const badge = el('span', { className: 'badge pass' });
      const out = createOutputCard('WCAG Metrics', '', onToast);

      const update = () => {
        const res = checkContrast(fg.value, bg.value);
        sample.style.color = fg.value;
        sample.style.background = bg.value;
        badge.textContent = `${res.ratio}:1 (${res.grade})`;
        badge.className = `badge ${res.aaNormal ? 'pass' : 'fail'}`;
        out.setOutput({ ...res, suggestedForeground: pickAccessibleTextColor(bg.value) });
      };

      fg.addEventListener('input', update);
      bg.addEventListener('input', update);
      root.append(
        el('div', { className: 'card' }, [
          el('div', { className: 'grid-2' }, [
            el('div', {}, [el('label', { className: 'field-label', textContent: 'Foreground' }), fg]),
            el('div', {}, [el('label', { className: 'field-label', textContent: 'Background' }), bg]),
          ]),
          el('div', { className: 'toolbar' }, [badge]),
          sample,
        ]),
        out.card,
      );
      update();
    },
  };
}
