/**
 * Topbar superior: hamburguesa móvil, título dinámico, búsqueda, notificaciones, usuario.
 */
export function Topbar() {
  return `
    <header class="topbar">
      <button class="topbar__hamburger" data-action="toggle-nav"
              aria-label="Abrir menú">
        <i class="bi bi-list" aria-hidden="true"></i>
      </button>

      <h1 class="topbar__title">
        <span id="topbar-title">Inicio</span>
        <small id="topbar-subtitle">Bienvenido al sistema</small>
      </h1>

      <div class="topbar__spacer"></div>

      <div class="topbar__search">
        <i class="bi bi-search" aria-hidden="true"></i>
        <input type="search" placeholder="Buscar pacientes, empleados…" aria-label="Búsqueda global">
        <kbd>⌘K</kbd>
      </div>

      <button class="topbar__icon-btn" aria-label="Notificaciones" data-action="placeholder">
        <i class="bi bi-bell" aria-hidden="true"></i>
        <span class="topbar__badge">3</span>
      </button>

      <a class="topbar__user" href="#/perfil" aria-label="Mi cuenta">
        <span class="topbar__user-avatar">DA</span>
        <span class="topbar__user-info">
          <span class="topbar__user-name">Dr. Administrador</span>
          <span class="topbar__user-role">Sistema</span>
        </span>
        <i class="bi bi-chevron-down" aria-hidden="true"></i>
      </a>
    </header>`;
}
