import { escapeHtml } from '../../lib/helpers.js';

/**
 * Migas de pan jerárquicas.
 * @param {Array<{label: string, href?: string}>} items
 */
export function Breadcrumb(items) {
  return `
    <nav class="breadcrumb" aria-label="Migas de pan">
      ${items.map((it, i) => {
        const isLast = i === items.length - 1;
        if (isLast) return `<span aria-current="page">${escapeHtml(it.label)}</span>`;
        return `<a href="${it.href || '#'}">${escapeHtml(it.label)}</a><i class="bi bi-chevron-right"></i>`;
      }).join('')}
    </nav>`;
}
