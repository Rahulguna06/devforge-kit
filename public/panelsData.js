import { formatJson, minifyJson } from '/src/tools/jsonFormat.js';
import { canonicalizeJson, inspectJson } from '/src/tools/jsonCanonical.js';
import { diffJson } from '/src/tools/jsonDiff.js';
import { csvToJson, jsonToCsv } from '/src/tools/csvJson.js';
import { parseUrlParts } from '/src/tools/queryString.js';
import { el, createOutputCard, createErrorSlot } from './ui.js';

export function buildDataPanels(onToast) {
  return {
    'json-format'(root) {
      const input = el('textarea', { value: '{"tool":"devforge","features":["cli","web"],"count":21}' });
      const err = createErrorSlot();
      const out = createOutputCard('Output', '', onToast);
      const run = (fn) => {
        err.clear();
        try { out.setOutput(fn()); } catch (e) { err.show(e); }
      };
      root.append(
        el('div', { className: 'card' }, [
          el('label', { className: 'field-label', textContent: 'JSON Input' }),
          input,
          el('div', { className: 'toolbar' }, [
            el('button', { className: 'btn-primary', type: 'button', textContent: 'Format', onClick: () => run(() => formatJson(input.value, { indent: 2 })) }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'Sort Keys', onClick: () => run(() => formatJson(input.value, { indent: 2, sortKeys: true })) }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'Minify', onClick: () => run(() => minifyJson(input.value)) }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'Canonical', onClick: () => run(() => canonicalizeJson(input.value)) }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'Inspect', onClick: () => run(() => inspectJson(input.value)) }),
          ]),
          err.box,
        ]),
        out.card,
      );
      run(() => formatJson(input.value, { indent: 2 }));
    },

    'json-diff'(root) {
      const left = el('textarea', { value: '{"name":"devforge","version":"1.0.0","deps":0}' });
      const right = el('textarea', { value: '{"name":"devforge","version":"1.1.0","license":"MIT"}' });
      const err = createErrorSlot();
      const out = createOutputCard('Structural Changes', '', onToast);
      const compare = () => {
        err.clear();
        try { out.setOutput(diffJson(left.value, right.value)); } catch (e) { err.show(e); }
      };
      root.append(
        el('div', { className: 'card' }, [
          el('div', { className: 'grid-2' }, [
            el('div', {}, [el('label', { className: 'field-label', textContent: 'Left JSON' }), left]),
            el('div', {}, [el('label', { className: 'field-label', textContent: 'Right JSON' }), right]),
          ]),
          el('div', { className: 'toolbar' }, [el('button', { className: 'btn-primary', type: 'button', textContent: 'Compare JSON', onClick: compare })]),
          err.box,
        ]),
        out.card,
      );
      compare();
    },

    'csv-json'(root) {
      const input = el('textarea', { value: 'name,role,active\nAda,Engineer,true\nLin,Designer,true' });
      const err = createErrorSlot();
      const out = createOutputCard('Result', '', onToast);
      const run = (fn) => {
        err.clear();
        try { out.setOutput(fn()); } catch (e) { err.show(e); }
      };
      root.append(
        el('div', { className: 'card' }, [
          el('label', { className: 'field-label', textContent: 'CSV or JSON Array Input' }),
          input,
          el('div', { className: 'toolbar' }, [
            el('button', { className: 'btn-primary', type: 'button', textContent: 'CSV → JSON', onClick: () => run(() => csvToJson(input.value)) }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'JSON → CSV', onClick: () => run(() => jsonToCsv(JSON.parse(input.value))) }),
          ]),
          err.box,
        ]),
        out.card,
      );
      run(() => csvToJson(input.value));
    },

    'query-string'(root) {
      const input = el('input', { type: 'text', value: 'https://example.com/search?q=devforge&tag=cli&tag=web#top' });
      const err = createErrorSlot();
      const out = createOutputCard('Parsed URL & Params', '', onToast);
      const update = () => {
        err.clear();
        try { out.setOutput(parseUrlParts(input.value)); } catch (e) { err.show(e); }
      };
      input.addEventListener('input', update);
      root.append(el('div', { className: 'card' }, [el('label', { className: 'field-label', textContent: 'Full URL' }), input, err.box]), out.card);
      update();
    },
  };
}
