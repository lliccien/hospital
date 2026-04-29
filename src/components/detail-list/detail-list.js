import { escapeHtml } from '../../lib/helpers.js';

/**
 * Lista descriptiva (dl/dt/dd).
 * @param {Array<{label:string, value:string}>} items
 */
export function DetailList(items) {
  return `<dl class="detail-list">
    ${items.map(it => `<div><dt>${escapeHtml(it.label)}</dt><dd>${it.value}</dd></div>`).join('')}
  </dl>`;
}
