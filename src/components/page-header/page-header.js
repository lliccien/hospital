import { escapeHtml } from '../../lib/helpers.js';

/**
 * Cabecera estándar de página.
 */
export function PageHeader({ icon, title, subtitle, actions = '' }) {
  return `
    <header class="page-header">
      ${icon ? `<div class="page-header__icon"><i class="bi ${icon}" aria-hidden="true"></i></div>` : ''}
      <div class="page-header__text">
        <h1>${escapeHtml(title)}</h1>
        ${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ''}
      </div>
      ${actions ? `<div class="page-header__actions">${actions}</div>` : ''}
    </header>`;
}
