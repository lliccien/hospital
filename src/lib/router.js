/**
 * Router por hash. Sin servidor, sin librerías.
 *
 * Patrones soportados:
 *   #/                            → inicio
 *   #/<modulo>                    → vista hub del módulo
 *   #/<modulo>/<subvista>         → sub-vista
 *
 * Las páginas se registran en el mapa que se le pasa a initRouter().
 * Cada página es una función (ctx) → {title, subtitle, html, onMount?}
 */

import { $, $$ } from './helpers.js';
import { modules } from './icons.js';

let pageRegistry = {};

export function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  if (!raw) return { module: 'inicio', subview: null, id: null, rest: [] };
  const parts = raw.split('/').filter(Boolean);
  const [module, subview, id, ...rest] = parts;
  return { module: module || 'inicio', subview: subview || null, id: id || null, rest };
}

function setActiveSidebar(module) {
  $$('.sidebar__item').forEach(a => {
    a.setAttribute('aria-current', a.dataset.module === module ? 'page' : 'false');
  });
}

function setTopbar(title, subtitle) {
  const t = $('#topbar-title');
  const s = $('#topbar-subtitle');
  if (t) t.textContent = title    ?? '';
  if (s) s.textContent = subtitle ?? '';
}

function setAccent(moduleKey) {
  const cfg = modules[moduleKey];
  if (!cfg) return;
  const root = document.documentElement;
  root.style.setProperty('--module-accent',      cfg.accent);
  root.style.setProperty('--module-accent-soft', cfg.accentSoft);
}

function resolvePage(ctx) {
  const pages = pageRegistry;

  if (ctx.module === 'perfil')      return pages.perfil;
  if (ctx.module === '404')         return pages.notFound;

  const modPages = pages[ctx.module];
  if (!modPages) return pages.notFound;

  if (typeof modPages === 'function') return modPages;
  if (ctx.subview && typeof modPages[ctx.subview] === 'function') return modPages[ctx.subview];
  if (typeof modPages._hub === 'function') return modPages._hub;

  return pages.notFound;
}

function render() {
  const ctx = parseHash();
  setActiveSidebar(ctx.module);
  setAccent(ctx.module);

  const pageFn = resolvePage(ctx) || pageRegistry.notFound;
  const outlet = $('#workspace');
  if (!outlet) return;

  let result;
  try {
    result = pageFn(ctx);
  } catch (err) {
    console.error('Error rendering page:', err);
    result = {
      title: 'Error',
      subtitle: 'Algo salió mal',
      html: `<div class="empty-state">
               <i class="bi bi-exclamation-triangle"></i>
               <h3>Error al renderizar la página</h3>
               <p>${String(err.message || err)}</p>
             </div>`
    };
  }

  if (!result) result = { title: '?', subtitle: '', html: '' };
  setTopbar(result.title, result.subtitle);
  outlet.innerHTML = result.html;
  outlet.scrollTop = 0;

  if (typeof result.onMount === 'function') {
    try { result.onMount(outlet); } catch (e) { console.error(e); }
  }
}

export function initRouter(pages) {
  pageRegistry = pages;
  window.addEventListener('hashchange', render);
  if (!location.hash || location.hash === '#') {
    location.hash = '#/inicio';
  } else {
    render();
  }
}

export const router = { render, parseHash };
