import { convertAllCases } from '/src/tools/textCase.js';
import { toTitleCase, toSentenceCase } from '/src/tools/textStyle.js';
import { slugify } from '/src/tools/slug.js';
import { getTextStats } from '/src/tools/textStats.js';
import { transformLines } from '/src/tools/lines.js';
import { diffLines } from '/src/tools/textDiff.js';
import { el, createOutputCard } from './ui.js';

export function buildTextPanels(onToast) {
  return {
    'case-convert'(root) {
      const input = el('input', { type: 'text', value: 'myAwesome_API-endpoint v2' });
      const out = createOutputCard('Converted Cases', '', onToast);
      const update = () => {
        out.setOutput({
          ...convertAllCases(input.value),
          title: toTitleCase(input.value),
          sentence: toSentenceCase(input.value),
        });
      };
      input.addEventListener('input', update);
      root.append(el('div', { className: 'card' }, [el('label', { className: 'field-label', textContent: 'Text / Identifier' }), input]), out.card);
      update();
    },

    slug(root) {
      const input = el('input', { type: 'text', value: 'Café & Crème Brûlée — Guide 2026!' });
      const sep = el('input', { type: 'text', value: '-', maxlength: 2 });
      const out = createOutputCard('Generated Slug', '', onToast);
      const update = () => out.setOutput(slugify(input.value, { separator: sep.value || '-' }));
      input.addEventListener('input', update);
      sep.addEventListener('input', update);
      root.append(
        el('div', { className: 'card grid-2' }, [
          el('div', {}, [el('label', { className: 'field-label', textContent: 'Input Title' }), input]),
          el('div', {}, [el('label', { className: 'field-label', textContent: 'Separator' }), sep]),
        ]),
        out.card,
      );
      update();
    },

    'text-stats'(root) {
      const input = el('textarea', { value: 'apple\nbanana\napple\ncherry\n\ndate' });
      const statsOut = createOutputCard('Statistics', '', onToast);
      const linesOut = createOutputCard('Cleaned Lines (Trim + Dedupe + Sort)', '', onToast);
      const update = () => {
        statsOut.setOutput(getTextStats(input.value));
        linesOut.setOutput(transformLines(input.value, { trim: true, removeEmpty: true, dedupe: true, sort: 'asc' }).output);
      };
      input.addEventListener('input', update);
      root.append(
        el('div', { className: 'card' }, [el('label', { className: 'field-label', textContent: 'Input Text' }), input]),
        el('div', { className: 'grid-2' }, [statsOut.card, linesOut.card]),
      );
      update();
    },

    'text-diff'(root) {
      const left = el('textarea', { value: 'alpha\nbeta\ngamma' });
      const right = el('textarea', { value: 'alpha\nbeta-2\ngamma\ndelta' });
      const out = createOutputCard('Unified Diff', '', onToast);
      const update = () => out.setOutput(diffLines(left.value, right.value).unified);
      left.addEventListener('input', update);
      right.addEventListener('input', update);
      root.append(
        el('div', { className: 'card grid-2' }, [
          el('div', {}, [el('label', { className: 'field-label', textContent: 'Original Text' }), left]),
          el('div', {}, [el('label', { className: 'field-label', textContent: 'Modified Text' }), right]),
        ]),
        out.card,
      );
      update();
    },
  };
}
