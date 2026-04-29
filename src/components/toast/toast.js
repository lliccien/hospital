import { escapeHtml } from '../../lib/helpers.js';

let toastSeq = 0;

/**
 * Muestra un toast temporal arriba-derecha.
 * Requiere que exista <div id="toasts"> en el DOM.
 */
export function toast({ type = 'info', msg, timeout = 3500 }) {
  const root = document.getElementById('toasts');
  if (!root) return;

  const icons = {
    info:    'bi-info-circle',
    success: 'bi-check-circle',
    warning: 'bi-exclamation-triangle',
    danger:  'bi-x-circle'
  };

  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.id = `toast-${++toastSeq}`;
  el.innerHTML = `<i class="bi ${icons[type]} toast__icon"></i><div class="toast__msg">${escapeHtml(msg)}</div>`;
  root.appendChild(el);

  setTimeout(() => {
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 200);
  }, timeout);
}
