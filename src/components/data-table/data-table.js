import { escapeHtml, initials } from '../../lib/helpers.js';
import { Badge } from '../badge/badge.js';

/**
 * Tabla de datos con búsqueda, filtros y paginación (todo decorativo en este demo).
 */
export function DataTable({ headers, rows, search = true, filters = null, footer = null }) {
  const headRow = headers.map(h =>
    `<th${h.align ? ` style="text-align:${h.align}"` : ''}>${escapeHtml(h.label || h)}</th>`
  ).join('');

  const bodyRows = rows.length === 0
    ? `<tr><td colspan="${headers.length}">
         <div class="empty-state" style="padding: 40px 16px">
           <i class="bi bi-inbox"></i>
           <h3>Sin resultados</h3>
           <p>No hay registros que coincidan con los filtros.</p>
         </div>
       </td></tr>`
    : rows.map(row => {
        const cells = row.map(c => {
          if (typeof c === 'object' && c !== null && 'html' in c) {
            return `<td${c.cls ? ` class="${c.cls}"` : ''}${c.align ? ` style="text-align:${c.align}"` : ''}>${c.html}</td>`;
          }
          return `<td>${escapeHtml(c)}</td>`;
        }).join('');
        return `<tr>${cells}</tr>`;
      }).join('');

  const filterChips = filters
    ? `<div class="data-table-filters">
         ${filters.map((f, i) => `<button class="filter-chip${i === 0 ? ' is-active' : ''}" type="button">${escapeHtml(f)}</button>`).join('')}
       </div>`
    : '';

  const searchBar = search
    ? `<div class="data-table-search">
         <i class="bi bi-search"></i>
         <input type="search" placeholder="Buscar…" aria-label="Buscar en la tabla">
       </div>`
    : '';

  const total = rows.length;
  const footerHtml = footer || `
    <span>Mostrando <strong>${total}</strong> de <strong>${total}</strong> registros</span>
    <div class="pagination">
      <button disabled aria-label="Anterior"><i class="bi bi-chevron-left"></i></button>
      <button class="is-active">1</button>
      <button>2</button>
      <button>3</button>
      <button aria-label="Siguiente"><i class="bi bi-chevron-right"></i></button>
    </div>`;

  return `
    <div class="data-table-wrap">
      <div class="data-table-toolbar">
        ${searchBar}
        ${filterChips}
      </div>
      <div class="data-table-scroll">
        <table class="data-table">
          <thead><tr>${headRow}</tr></thead>
          <tbody>${bodyRows}</tbody>
        </table>
      </div>
      <div class="data-table-footer">${footerHtml}</div>
    </div>`;
}

/* ---------- Cell helpers ---------- */

export function cellUser(name, sub = '') {
  return {
    html: `<div class="cell-user">
             <div class="avatar">${escapeHtml(initials(name))}</div>
             <div>
               <div class="cell-primary">${escapeHtml(name)}</div>
               ${sub ? `<div class="cell-muted">${escapeHtml(sub)}</div>` : ''}
             </div>
           </div>`
  };
}

export function cellActions(actions = []) {
  const html = actions.map(a =>
    `<button class="icon-btn ${a.danger ? 'icon-btn--danger' : ''}" aria-label="${escapeHtml(a.label)}" data-action="${a.action || 'placeholder'}">
       <i class="bi ${a.icon}"></i>
     </button>`
  ).join('');
  return { html, cls: 'cell-actions' };
}

export function cellBadge(text, variant) {
  return { html: Badge(text, variant) };
}

export function cellHtml(html, cls = '') {
  return { html, cls };
}
