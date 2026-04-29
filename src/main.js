/**
 * Bootstrap de la aplicación.
 * - Monta el shell (sidebar + topbar + outlet)
 * - Registra páginas en el router
 * - Configura listeners globales (sidebar móvil, atajos, modal)
 */

import { mountShell }   from './layouts/shell.js';
import { initRouter }   from './lib/router.js';
import { pages }        from './pages/index.js';
import { closeModal }   from './components/modal/modal.js';
import { toast }        from './components/toast/toast.js';
import { $ }            from './lib/helpers.js';

// 1. Render del layout
mountShell(document.getElementById('app'));

// 2. Router
initRouter(pages);

// 3. Listeners globales
const sidebar = $('.sidebar');

const closeSidebar  = () => sidebar?.classList.remove('is-open');
const toggleSidebar = () => sidebar?.classList.toggle('is-open');

document.addEventListener('click', (e) => {
  // Modal close
  if (e.target.closest('[data-modal-close]')) {
    closeModal();
    return;
  }

  // Acciones globales
  const target = e.target.closest('[data-action]');
  if (target) {
    const action = target.dataset.action;
    if (action === 'toggle-nav') toggleSidebar();
    else if (action === 'placeholder') {
      e.preventDefault();
      toast({ type: 'info', msg: 'Acción de demostración' });
    }
    return;
  }

  // Click fuera del sidebar móvil → cierra drawer
  if (sidebar?.classList.contains('is-open') && !e.target.closest('.sidebar')) {
    closeSidebar();
  }
});

// Cerrar drawer al click en un link del sidebar
sidebar?.addEventListener('click', (e) => {
  if (e.target.closest('a.sidebar__item, a.sidebar__logout')) closeSidebar();
});

// Atajos de teclado
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeSidebar();
  }
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    $('.topbar__search input')?.focus();
  }
});
