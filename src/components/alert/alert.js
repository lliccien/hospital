import { escapeHtml } from '../../lib/helpers.js';

export function Alert({ variant = 'info', title, msg, icon = null }) {
  const defaultIcons = {
    info: 'bi-info-circle',
    success: 'bi-check-circle',
    warning: 'bi-exclamation-triangle',
    danger: 'bi-exclamation-octagon'
  };
  return `
    <div class="alert alert--${variant}">
      <i class="bi ${icon || defaultIcons[variant]}"></i>
      <div class="alert__body">
        ${title ? `<h4 class="alert__title">${escapeHtml(title)}</h4>` : ''}
        <p class="alert__msg">${escapeHtml(msg)}</p>
      </div>
    </div>`;
}
