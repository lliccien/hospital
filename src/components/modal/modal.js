import { escapeHtml } from '../../lib/helpers.js';

/**
 * Modal con backdrop. El cierre se maneja globalmente en main.js (click backdrop / Esc / botón X).
 */
export function openModal({ title, body, actions = '', size = '' }) {
  const root = document.getElementById('modal-root');
  if (!root) return;

  root.innerHTML = `
    <div class="modal-backdrop" data-modal-close></div>
    <div class="modal ${size === 'lg' ? 'modal--lg' : ''}" role="dialog" aria-modal="true">
      <header class="modal__header">
        <h3 class="modal__title">${escapeHtml(title)}</h3>
        <button class="modal__close" aria-label="Cerrar" data-modal-close><i class="bi bi-x-lg"></i></button>
      </header>
      <div class="modal__body">${body}</div>
      ${actions ? `<footer class="modal__footer">${actions}</footer>` : ''}
    </div>`;

  root.classList.add('is-open');
  root.setAttribute('aria-hidden', 'false');
}

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.classList.remove('is-open');
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '';
}
