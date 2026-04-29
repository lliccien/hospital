import { escapeHtml } from '../../lib/helpers.js';

export function StatPill({ icon, label, value }) {
  return `
    <div class="stat-pill">
      <div class="stat-pill__icon"><i class="bi ${icon}"></i></div>
      <div>
        <div class="stat-pill__value">${escapeHtml(value)}</div>
        <div class="stat-pill__label">${escapeHtml(label)}</div>
      </div>
    </div>`;
}
