import { encodeBase64, encodeBase64Url, decodeBase64 } from '/src/tools/base64.js';
import { encodeUrlComponentStrict, decodeUrlComponentStrict } from '/src/tools/urlCodec.js';
import { escapeHtml, unescapeHtml } from '/src/tools/htmlEntities.js';
import { decodeJwt } from '/src/tools/jwt.js';
import { sha256Hex, fnv1a32Hex } from '/src/tools/hash.js';
import { generateUuidBatch } from '/src/tools/uuid.js';
import { generatePassword, generatePassphrase } from '/src/tools/password.js';
import { el, createOutputCard, createErrorSlot } from './ui.js';

export function buildCryptoPanels(onToast) {
  return {
    base64(root) {
      const input = el('textarea', { value: 'Hello devforge 🚀' });
      const err = createErrorSlot();
      const out = createOutputCard('Result', '', onToast);
      const run = (fn) => {
        err.clear();
        try { out.setOutput(fn()); } catch (e) { err.show(e); }
      };
      root.append(
        el('div', { className: 'card' }, [
          el('label', { className: 'field-label', textContent: 'Input Text' }),
          input,
          el('div', { className: 'toolbar' }, [
            el('button', { className: 'btn-primary', type: 'button', textContent: 'Base64 Encode', onClick: () => run(() => encodeBase64(input.value)) }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'Base64URL', onClick: () => run(() => encodeBase64Url(input.value)) }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'Base64 Decode', onClick: () => run(() => decodeBase64(input.value)) }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'URL Encode', onClick: () => run(() => encodeUrlComponentStrict(input.value)) }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'URL Decode', onClick: () => run(() => decodeUrlComponentStrict(input.value)) }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'HTML Escape', onClick: () => run(() => escapeHtml(input.value)) }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'HTML Unescape', onClick: () => run(() => unescapeHtml(input.value)) }),
          ]),
          err.box,
        ]),
        out.card,
      );
      run(() => encodeBase64(input.value));
    },

    jwt(root) {
      const sample = `${encodeBase64Url('{"alg":"HS256","typ":"JWT"}')}.${encodeBase64Url('{"sub":"demo_user","role":"dev","exp":1900000000}')}.signature`;
      const input = el('textarea', { value: sample });
      const err = createErrorSlot();
      const out = createOutputCard('Decoded JWT', '', onToast);
      const update = () => {
        err.clear();
        try { out.setOutput(decodeJwt(input.value)); } catch (e) { err.show(e); }
      };
      input.addEventListener('input', update);
      root.append(el('div', { className: 'card' }, [el('label', { className: 'field-label', textContent: 'JWT Token' }), input, err.box]), out.card);
      update();
    },

    hash(root) {
      const input = el('textarea', { value: 'abc' });
      const out = createOutputCard('Checksums', '', onToast);
      const update = () => out.setOutput({ sha256: sha256Hex(input.value), fnv1a32: fnv1a32Hex(input.value) });
      input.addEventListener('input', update);
      root.append(el('div', { className: 'card' }, [el('label', { className: 'field-label', textContent: 'Input Text' }), input]), out.card);
      update();
    },

    'uuid-password'(root) {
      const count = el('input', { type: 'number', min: 1, max: 50, value: 5 });
      const length = el('input', { type: 'number', min: 8, max: 128, value: 24 });
      const out = createOutputCard('Generated Output', '', onToast);
      const genUuid = () => out.setOutput(generateUuidBatch(Number(count.value)).join('\n'));
      const genPw = () => out.setOutput(generatePassword({ length: Number(length.value) }));
      const genPhrase = () => out.setOutput(generatePassphrase({ words: 5 }));
      root.append(
        el('div', { className: 'card' }, [
          el('div', { className: 'grid-2' }, [
            el('div', {}, [el('label', { className: 'field-label', textContent: 'UUID Count' }), count]),
            el('div', {}, [el('label', { className: 'field-label', textContent: 'Password Length' }), length]),
          ]),
          el('div', { className: 'toolbar' }, [
            el('button', { className: 'btn-primary', type: 'button', textContent: 'Generate UUIDs', onClick: genUuid }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'Generate Password', onClick: genPw }),
            el('button', { className: 'btn-ghost', type: 'button', textContent: 'Generate Passphrase', onClick: genPhrase }),
          ]),
        ]),
        out.card,
      );
      genUuid();
    },
  };
}
