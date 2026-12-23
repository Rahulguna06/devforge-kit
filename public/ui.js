export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'className') node.className = value;
    else if (key === 'textContent') node.textContent = value;
    else if (key.startsWith('on') && typeof value === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (value !== false && value !== null && value !== undefined) {
      node.setAttribute(key, String(value));
    }
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child === null || child === undefined) continue;
    node.append(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

export function createOutputCard(title, initialText = '', onToast = () => {}) {
  const pre = el('pre', { className: 'output-pre', textContent: initialText });
  const copyBtn = el('button', {
    className: 'btn-ghost',
    type: 'button',
    textContent: 'Copy',
    onClick: async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent);
        onToast('Copied to clipboard');
      } catch {
        onToast('Select text to copy');
      }
    },
  });
  const card = el('div', { className: 'card' }, [
    el('div', { className: 'toolbar' }, [el('strong', { textContent: title }), copyBtn]),
    pre,
  ]);
  return {
    card,
    setOutput(value) {
      pre.textContent = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
    },
  };
}

export function createErrorSlot() {
  const box = el('div', { className: 'error-banner', hidden: true });
  return {
    box,
    clear() {
      box.hidden = true;
      box.textContent = '';
    },
    show(err) {
      box.hidden = false;
      box.textContent = err?.message ?? String(err);
    },
  };
}
