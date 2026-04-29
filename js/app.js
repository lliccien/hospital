/**
 * Sistema Hospital MQ — App
 * Vanilla JS, sin frameworks. Event delegation por data-action.
 */
(() => {
  'use strict';

  const VIEWS = [
    'inicio', 'administracion', 'bienes', 'direccion', 'enfermeria',
    'informatica', 'mantenimiento', 'registros', 'rrhh', 'seguridad',
    'servicios', 'perfiles'
  ];

  const TITLES = {
    inicio:         { title: 'Inicio',              subtitle: 'Bienvenido al sistema' },
    administracion: { title: 'Administración',      subtitle: 'Gestión administrativa' },
    bienes:         { title: 'Bienes Nacionales',   subtitle: 'Inventario de activos' },
    direccion:      { title: 'Dirección',           subtitle: 'Gestión directiva' },
    enfermeria:     { title: 'Enfermería',          subtitle: 'Servicio de enfermería' },
    informatica:    { title: 'Informática',         subtitle: 'Soporte tecnológico' },
    mantenimiento:  { title: 'Mantenimiento',       subtitle: 'Servicios técnicos' },
    registros:      { title: 'Registros Médicos',   subtitle: 'Historias clínicas' },
    rrhh:           { title: 'RRHH',                subtitle: 'Recursos humanos' },
    seguridad:      { title: 'Seguridad',           subtitle: 'Vigilancia y control' },
    servicios:      { title: 'Servicios Generales', subtitle: 'Áreas de apoyo' },
    perfiles:       { title: 'Gestión de Usuarios', subtitle: 'Perfiles del sistema' }
  };

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Login ---------- */

  const loginScreen = $('#login-screen');
  const loginCard   = $('#login-card');
  const appShell    = $('#app-shell');
  const loginForm   = $('#login-form');

  const flipCard = () => loginCard.classList.toggle('is-flipped');

  const enterApp = (e) => {
    if (e) e.preventDefault();
    loginScreen.classList.add('is-off');
    appShell.hidden = false;
    showView('inicio');
  };

  const exitApp = () => {
    loginScreen.classList.remove('is-off');
    setTimeout(() => {
      loginCard.classList.remove('is-flipped');
      appShell.hidden = true;
    }, 600);
  };

  /* ---------- Navegación ---------- */

  const showView = (name) => {
    if (!VIEWS.includes(name)) return;

    VIEWS.forEach(v => {
      const panel = $(`[data-view-panel="${v}"]`);
      if (panel) panel.hidden = (v !== name);
    });

    $$('.sidebar__item').forEach(b => {
      const isActive = b.dataset.view === name;
      b.setAttribute('aria-current', isActive ? 'page' : 'false');
    });

    const meta = TITLES[name];
    if (meta) {
      const titleEl = $('#topbar-title');
      const subEl   = $('#topbar-subtitle');
      if (titleEl) titleEl.textContent = meta.title;
      if (subEl)   subEl.textContent   = meta.subtitle;
    }

    closeSidebar();
    $('.workspace')?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ---------- Sidebar móvil ---------- */

  const sidebar = $('.sidebar');
  const openSidebar  = () => sidebar?.classList.add('is-open');
  const closeSidebar = () => sidebar?.classList.remove('is-open');
  const toggleSidebar = () => sidebar?.classList.toggle('is-open');

  /* ---------- Bind global de acciones ---------- */

  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) {
      // Click fuera del sidebar (en el backdrop) cierra el drawer móvil
      if (sidebar?.classList.contains('is-open') && !e.target.closest('.sidebar')) {
        closeSidebar();
      }
      return;
    }
    const action = target.dataset.action;

    if (action === 'flip')            flipCard();
    else if (action === 'enter')      enterApp(e);
    else if (action === 'exit')       exitApp();
    else if (action === 'view')       showView(target.dataset.view);
    else if (action === 'toggle-nav') toggleSidebar();
    else if (action === 'placeholder') {
      window.alert('Módulo en desarrollo');
    }
  });

  // Submit del form de login (también soporta Enter)
  loginForm?.addEventListener('submit', enterApp);

  // Cerrar drawer móvil con Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSidebar();
  });

  /* ---------- Init ---------- */

  // Vista por defecto si el sistema se muestra al cargar (no aplica aquí: parte oculto)
  // Pero si por dev-tools alguien quita el hidden, dejamos un estado consistente:
  if (!appShell.hidden) showView('inicio');

})();
