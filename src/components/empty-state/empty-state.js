import { escapeHtml } from '../../lib/helpers.js';

export function EmptyState({ icon = 'bi-inbox', title, msg, action = '' }) {
  return `
    <div class="empty-state">
      <i class="bi ${icon}"></i>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(msg)}</p>
      ${action}
    </div>`;
}
