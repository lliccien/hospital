import { escapeHtml } from '../../lib/helpers.js';

/**
 * Badge / pill de estado.
 * @param {string} text
 * @param {'success'|'warning'|'danger'|'info'|'neutral'|'accent'} variant
 * @param {string|null} icon - clase bootstrap-icons opcional
 */
export function Badge(text, variant = 'neutral', icon = null) {
  return `<span class="badge badge--${variant}">${icon ? `<i class="bi ${icon}"></i>` : ''}${escapeHtml(text)}</span>`;
}
