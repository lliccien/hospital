import { escapeHtml } from '../../lib/helpers.js';

/**
 * Tarjeta del hub de un módulo (lista de sub-vistas).
 */
export function HubCard({ href, icon, title, count, desc }) {
  return `
    <a class="hub-card" href="${href}">
      <div class="hub-card__head">
        <div class="hub-card__icon"><i class="bi ${icon}"></i></div>
        <div>
          <h3 class="hub-card__title">${escapeHtml(title)}</h3>
          ${count ? `<div class="hub-card__count">${escapeHtml(count)}</div>` : ''}
        </div>
      </div>
      <p class="hub-card__desc">${escapeHtml(desc)}</p>
      <span class="hub-card__cta">Abrir <i class="bi bi-arrow-right"></i></span>
    </a>`;
}
