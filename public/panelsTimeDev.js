import { convertTimestamp } from '/src/tools/timestamp.js';
import { describeCron } from '/src/tools/cronDescribe.js';
import { getNextCronRuns } from '/src/tools/cronNext.js';
import { testRegex } from '/src/tools/regex.js';
import { COMMON_REGEX_PATTERNS } from '/src/tools/regexLibrary.js';
import { parseSemver, compareSemver } from '/src/tools/semver.js';
import { bumpSemver, satisfiesSemver } from '/src/tools/semverRange.js';
import { lookupHttpStatus } from '/src/tools/httpStatus.js';
import { parseChmod } from '/src/tools/chmod.js';
import { renderMarkdownSafe } from '/src/tools/markdownPreview.js';
import { buildMarkdownToc } from '/src/tools/markdownToc.js';
import { el, createOutputCard, createErrorSlot } from './ui.js';

export function buildTimeDevPanels(onToast) {
  return {
    timestamp(root) {
      const input = el('input', { type: 'text', value: String(Math.floor(Date.now() / 1000)) });
      const err = createErrorSlot();
      const out = createOutputCard('Converted Time', '', onToast);
      const update = () => {
        err.clear();
        try { out.setOutput(convertTimestamp(input.value)); } catch (e) { err.show(e); }
      };
      input.addEventListener('input', update);
      root.append(
        el('div', { className: 'card' }, [
          el('label', { className: 'field-label', textContent: 'Unix Timestamp or ISO-8601 Date' }),
          input,
          el('div', { className: 'toolbar' }, [
            el('button', { className: 'btn-primary', type: 'button', textContent: 'Use Now', onClick: () => { input.value = String(Math.floor(Date.now() / 1000)); update(); } }),
          ]),
          err.box,
        ]),
        out.card,
      );
      update();
    },

    cron(root) {
      const input = el('input', { type: 'text', value: '*/15 9-17 * * MON-FRI' });
      const err = createErrorSlot();
      const out = createOutputCard('Schedule Summary & Next Runs (UTC)', '', onToast);
      const update = () => {
        err.clear();
        try {
          out.setOutput({
            description: describeCron(input.value),
            nextRuns: getNextCronRuns(input.value, { count: 6 }),
          });
        } catch (e) { err.show(e); }
      };
      input.addEventListener('input', update);
      root.append(el('div', { className: 'card' }, [el('label', { className: 'field-label', textContent: '5-field Cron Expression' }), input, err.box]), out.card);
      update();
    },

    regex(root) {
      const pattern = el('input', { type: 'text', value: '([a-z]+)=(\\d+)' });
      const flags = el('input', { type: 'text', value: 'g' });
      const sample = el('textarea', { value: 'alpha=10 beta=25 gamma=3' });
      const preset = el('select', {}, [
        el('option', { value: '', textContent: 'Load common preset...' }),
        ...COMMON_REGEX_PATTERNS.map((p) => el('option', { value: p.pattern, textContent: p.label })),
      ]);
      const err = createErrorSlot();
      const out = createOutputCard('Matches', '', onToast);
      const update = () => {
        err.clear();
        try { out.setOutput(testRegex(pattern.value, sample.value, flags.value)); } catch (e) { err.show(e); }
      };
      preset.addEventListener('change', () => {
        if (preset.value) { pattern.value = preset.value; flags.value = 'gm'; update(); }
      });
      pattern.addEventListener('input', update);
      flags.addEventListener('input', update);
      sample.addEventListener('input', update);
      root.append(
        el('div', { className: 'card' }, [
          preset,
          el('div', { className: 'grid-2' }, [
            el('div', {}, [el('label', { className: 'field-label', textContent: 'Pattern' }), pattern]),
            el('div', {}, [el('label', { className: 'field-label', textContent: 'Flags' }), flags]),
          ]),
          el('label', { className: 'field-label', textContent: 'Sample Text' }),
          sample,
          err.box,
        ]),
        out.card,
      );
      update();
    },

    semver(root) {
      const version = el('input', { type: 'text', value: '1.4.2' });
      const range = el('input', { type: 'text', value: '^1.2.0' });
      const err = createErrorSlot();
      const out = createOutputCard('SemVer Result', '', onToast);
      const update = () => {
        err.clear();
        try {
          out.setOutput({
            parsed: parseSemver(version.value),
            satisfies: satisfiesSemver(version.value, range.value),
            bumpPatch: bumpSemver(version.value, 'patch'),
            bumpMinor: bumpSemver(version.value, 'minor'),
            bumpMajor: bumpSemver(version.value, 'major'),
            comparedTo1_0_0: compareSemver(version.value, '1.0.0'),
          });
        } catch (e) { err.show(e); }
      };
      version.addEventListener('input', update);
      range.addEventListener('input', update);
      root.append(
        el('div', { className: 'card grid-2' }, [
          el('div', {}, [el('label', { className: 'field-label', textContent: 'Version' }), version]),
          el('div', {}, [el('label', { className: 'field-label', textContent: 'Range' }), range]),
          err.box,
        ]),
        out.card,
      );
      update();
    },

    'http-status'(root) {
      const query = el('input', { type: 'text', value: '' , placeholder: 'Search 404, redirect, rate limit...' });
      const out = createOutputCard('Matching Status Codes', '', onToast);
      const update = () => out.setOutput(lookupHttpStatus(query.value));
      query.addEventListener('input', update);
      root.append(el('div', { className: 'card' }, [el('label', { className: 'field-label', textContent: 'Filter Status Codes' }), query]), out.card);
      update();
    },

    chmod(root) {
      const input = el('input', { type: 'text', value: '755' });
      const err = createErrorSlot();
      const out = createOutputCard('Permissions Breakdown', '', onToast);
      const update = () => {
        err.clear();
        try { out.setOutput(parseChmod(input.value)); } catch (e) { err.show(e); }
      };
      input.addEventListener('input', update);
      root.append(el('div', { className: 'card' }, [el('label', { className: 'field-label', textContent: 'Octal (755) or Symbolic (rwxr-xr-x)' }), input, err.box]), out.card);
      update();
    },

    'markdown-preview'(root) {
      const input = el('textarea', { value: '# Welcome\n\nWrite **safe** Markdown with `inline code`.\n\n## Features\n- Zero dependencies\n- Escaped HTML output' });
      const preview = el('div', { className: 'preview-box' });
      const toc = createOutputCard('Extracted TOC', '', onToast);
      const update = () => {
        preview.innerHTML = renderMarkdownSafe(input.value);
        toc.setOutput(buildMarkdownToc(input.value) || '(No headings found)');
      };
      input.addEventListener('input', update);
      root.append(
        el('div', { className: 'card grid-2' }, [
          el('div', {}, [el('label', { className: 'field-label', textContent: 'Markdown' }), input]),
          el('div', {}, [el('label', { className: 'field-label', textContent: 'Safe Preview' }), preview]),
        ]),
        toc.card,
      );
      update();
    },
  };
}
