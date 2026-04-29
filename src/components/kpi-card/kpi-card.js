import { escapeHtml } from '../../lib/helpers.js';

/**
 * Tarjeta de KPI con cambio porcentual.
 */
export function KpiCard({ icon, label, value, delta = null, deltaLabel = '' }) {
  let deltaHtml = '';
  if (delta !== null) {
    const dir = delta > 0 ? 'is-up' : delta < 0 ? 'is-down' : 'is-flat';
    const arrow = delta > 0 ? 'bi-arrow-up' : delta < 0 ? 'bi-arrow-down' : 'bi-dash';
    deltaHtml = `<span class="kpi-card__delta ${dir}">
                   <i class="bi ${arrow}"></i>
                   ${Math.abs(delta)}% ${escapeHtml(deltaLabel)}
                 </span>`;
  }
  return `
    <article class="kpi-card">
      ${icon ? `<div class="kpi-card__icon"><i class="bi ${icon}"></i></div>` : ''}
      <div class="kpi-card__body">
        <p class="kpi-card__label">${escapeHtml(label)}</p>
        <p class="kpi-card__value">${escapeHtml(value)}</p>
        ${deltaHtml}
      </div>
    </article>`;
}
