import { TOOL_CATALOG, TOOL_CATEGORIES, getToolById } from '/src/registry.js';
import { fuzzySearchTools } from '/src/registrySearch.js';
import { loadPrefs, savePrefs } from './storage.js';
import { el } from './ui.js';
import { createPanelMap } from './panelRegistry.js';

const prefs = loadPrefs();
let activeCategory = 'All';
let activeToolId = TOOL_CATALOG[0].id;
let toastTimer;

const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebar-backdrop');
const searchInput = document.getElementById('tool-search');
const categoryPills = document.getElementById('category-pills');
const toolNav = document.getElementById('tool-nav');
const activeTitle = document.getElementById('active-tool-title');
const activeDesc = document.getElementById('active-tool-desc');
const workspace = document.getElementById('workspace');
const favoriteBtn = document.getElementById('favorite-toggle');
const themeBtn = document.getElementById('theme-toggle');
const shortcutBtn = document.getElementById('shortcut-btn');
const shortcutModal = document.getElementById('shortcut-modal');
const closeModalBtn = document.getElementById('close-modal');
const menuToggle = document.getElementById('menu-toggle');
const closeSidebar = document.getElementById('close-sidebar');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
}

const panels = createPanelMap(showToast);

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  prefs.theme = theme;
  savePrefs(prefs);
}

function setSidebarOpen(open) {
  sidebar.classList.toggle('open', open);
  backdrop.hidden = !open;
}

function renderCategories() {
  const names = ['All', ...TOOL_CATEGORIES];
  categoryPills.replaceChildren(
    ...names.map((name) =>
      el('button', {
        type: 'button',
        className: `pill ${activeCategory === name ? 'active' : ''}`,
        textContent: name,
        onClick: () => {
          activeCategory = name;
          renderCategories();
          renderNav();
        },
      }),
    ),
  );
}

function renderNav() {
  const tools = fuzzySearchTools(searchInput.value, { category: activeCategory });
  const fragments = [];
  const favTools = tools.filter((t) => prefs.favorites.includes(t.id));
  if (favTools.length > 0 && !searchInput.value.trim()) {
    fragments.push(el('div', { className: 'nav-group-label', textContent: 'Pinned' }));
    for (const tool of favTools) {
      fragments.push(makeNavButton(tool, true));
    }
  }
  fragments.push(el('div', { className: 'nav-group-label', textContent: `Tools (${tools.length})` }));
  for (const tool of tools) {
    fragments.push(makeNavButton(tool, prefs.favorites.includes(tool.id)));
  }
  toolNav.replaceChildren(...fragments);
}

function makeNavButton(tool, pinned) {
  return el('button', {
    type: 'button',
    className: `nav-item ${tool.id === activeToolId ? 'active' : ''}`,
    onClick: () => {
      selectTool(tool.id);
      setSidebarOpen(false);
    },
  }, [
    el('span', { textContent: tool.name }),
    pinned ? el('span', { textContent: '★' }) : null,
  ]);
}

function selectTool(toolId, updateHash = true) {
  const tool = getToolById(toolId) ?? TOOL_CATALOG[0];
  activeToolId = tool.id;
  activeTitle.textContent = tool.name;
  activeDesc.textContent = tool.description;
  favoriteBtn.textContent = prefs.favorites.includes(tool.id) ? '★ Pinned' : '☆ Pin';

  prefs.recents = [tool.id, ...prefs.recents.filter((id) => id !== tool.id)].slice(0, 8);
  savePrefs(prefs);

  workspace.replaceChildren();
  const render = panels[tool.id];
  if (render) render(workspace);
  if (updateHash && window.location.hash !== `#${tool.id}`) {
    window.location.hash = tool.id;
  }
  renderNav();
}

favoriteBtn.addEventListener('click', () => {
  if (prefs.favorites.includes(activeToolId)) {
    prefs.favorites = prefs.favorites.filter((id) => id !== activeToolId);
    showToast('Removed from pinned');
  } else {
    prefs.favorites = [activeToolId, ...prefs.favorites];
    showToast('Pinned tool');
  }
  savePrefs(prefs);
  favoriteBtn.textContent = prefs.favorites.includes(activeToolId) ? '★ Pinned' : '☆ Pin';
  renderNav();
});

themeBtn.addEventListener('click', () => applyTheme(prefs.theme === 'dark' ? 'light' : 'dark'));
searchInput.addEventListener('input', renderNav);
menuToggle.addEventListener('click', () => setSidebarOpen(true));
closeSidebar.addEventListener('click', () => setSidebarOpen(false));
backdrop.addEventListener('click', () => setSidebarOpen(false));
shortcutBtn.addEventListener('click', () => { shortcutModal.hidden = false; });
closeModalBtn.addEventListener('click', () => { shortcutModal.hidden = true; });
shortcutModal.addEventListener('click', (e) => {
  if (e.target === shortcutModal) shortcutModal.hidden = true;
});

window.addEventListener('hashchange', () => {
  const fromHash = window.location.hash.replace(/^#/, '');
  if (fromHash && getToolById(fromHash)) selectTool(fromHash, false);
});

document.addEventListener('keydown', (e) => {
  const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
  if (e.key === 'Escape') {
    shortcutModal.hidden = true;
    setSidebarOpen(false);
    if (document.activeElement === searchInput) {
      searchInput.value = '';
      searchInput.blur();
      renderNav();
    }
    return;
  }
  if (typing) return;
  if (e.key === '/') { e.preventDefault(); searchInput.focus(); }
  else if (e.key === '?') shortcutModal.hidden = false;
  else if (e.key === 't') applyTheme(prefs.theme === 'dark' ? 'light' : 'dark');
});

applyTheme(prefs.theme);
renderCategories();
const initialHash = window.location.hash.replace(/^#/, '');
selectTool(getToolById(initialHash) ? initialHash : (prefs.recents[0] ?? TOOL_CATALOG[0].id), false);
