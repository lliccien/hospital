/**
 * Sidebar de navegación principal.
 * Las rutas usan hash routing.
 */
export function Sidebar() {
  return `
    <aside class="sidebar" aria-label="Navegación principal">
      <div class="sidebar__brand">
        <img src="img/logo.webp" alt="" aria-hidden="true">
        <div class="sidebar__brand-text">
          <span class="sidebar__brand-name">Hospital MQ</span>
          <span class="sidebar__brand-tag">Sistema interno</span>
        </div>
      </div>

      <nav class="sidebar__nav" aria-label="Módulos">
        <a class="sidebar__item" href="#/inicio" data-module="inicio">
          <i class="bi bi-speedometer2" aria-hidden="true"></i><span>Inicio</span>
        </a>
        <a class="sidebar__item" href="#/administracion" data-module="administracion">
          <i class="bi bi-building" aria-hidden="true"></i><span>Administración</span>
        </a>
        <a class="sidebar__item" href="#/bienes" data-module="bienes">
          <i class="bi bi-box-seam" aria-hidden="true"></i><span>Bienes Nacionales</span>
        </a>
        <a class="sidebar__item" href="#/direccion" data-module="direccion">
          <i class="bi bi-person-badge" aria-hidden="true"></i><span>Dirección</span>
        </a>
        <a class="sidebar__item" href="#/enfermeria" data-module="enfermeria">
          <i class="bi bi-heart-pulse" aria-hidden="true"></i><span>Enfermería</span>
        </a>
        <a class="sidebar__item" href="#/informatica" data-module="informatica">
          <i class="bi bi-pc-display" aria-hidden="true"></i><span>Informática</span>
        </a>
        <a class="sidebar__item" href="#/mantenimiento" data-module="mantenimiento">
          <i class="bi bi-tools" aria-hidden="true"></i><span>Mantenimiento</span>
        </a>
        <a class="sidebar__item" href="#/registros" data-module="registros">
          <i class="bi bi-folder2-open" aria-hidden="true"></i><span>Registros Médicos</span>
        </a>
        <a class="sidebar__item" href="#/rrhh" data-module="rrhh">
          <i class="bi bi-people" aria-hidden="true"></i><span>RRHH</span>
        </a>
        <a class="sidebar__item" href="#/seguridad" data-module="seguridad">
          <i class="bi bi-shield-check" aria-hidden="true"></i><span>Seguridad</span>
        </a>
        <a class="sidebar__item" href="#/servicios" data-module="servicios">
          <i class="bi bi-gear" aria-hidden="true"></i><span>Servicios Generales</span>
        </a>
      </nav>

      <div class="sidebar__footer">
        <a class="sidebar__logout" href="#/perfil">
          <i class="bi bi-person-circle" aria-hidden="true"></i><span>Mi cuenta</span>
        </a>
      </div>
    </aside>`;
}
