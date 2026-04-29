import { escapeHtml } from '../../lib/helpers.js';

export function Tabs(items, active = 0) {
  return `
    <div class="tabs" role="tablist">
      ${items.map((it, i) =>
        `<button class="tab${i === active ? ' is-active' : ''}" role="tab"
                 ${it.href ? `data-href="${it.href}"` : ''}>${escapeHtml(it.label)}</button>`
      ).join('')}
    </div>`;
}
