/**
 * Mapping centralizado de módulos: iconos, colores de acento, títulos.
 * También iconos de sub-vistas comunes.
 */

export const modules = {
  inicio:         { icon: 'bi-speedometer2',    title: 'Inicio',              subtitle: 'Panel general del sistema',     accent: '#14b8a6', accentSoft: '#ccfbf1' },
  administracion: { icon: 'bi-building',        title: 'Administración',      subtitle: 'Gestión administrativa',         accent: '#f59e0b', accentSoft: '#fef3c7' },
  bienes:         { icon: 'bi-box-seam',        title: 'Bienes Nacionales',   subtitle: 'Inventario y control de activos',accent: '#06b6d4', accentSoft: '#cffafe' },
  direccion:      { icon: 'bi-person-badge',    title: 'Dirección',           subtitle: 'Gestión directiva',              accent: '#3b82f6', accentSoft: '#dbeafe' },
  enfermeria:     { icon: 'bi-heart-pulse',     title: 'Enfermería',          subtitle: 'Servicio de enfermería',         accent: '#ec4899', accentSoft: '#fce7f3' },
  informatica:    { icon: 'bi-pc-display',      title: 'Informática',         subtitle: 'Soporte tecnológico',            accent: '#6366f1', accentSoft: '#e0e7ff' },
  mantenimiento:  { icon: 'bi-tools',           title: 'Mantenimiento Técnico',subtitle:'Servicios técnicos del hospital',accent: '#f97316', accentSoft: '#ffedd5' },
  registros:      { icon: 'bi-folder2-open',    title: 'Registros Médicos',   subtitle: 'Historias clínicas y estadísticas',accent: '#dc2626', accentSoft: '#fee2e2' },
  rrhh:           { icon: 'bi-people',          title: 'Recursos Humanos',    subtitle: 'Gestión del talento humano',     accent: '#8b5cf6', accentSoft: '#ede9fe' },
  seguridad:      { icon: 'bi-shield-check',    title: 'Seguridad',           subtitle: 'Vigilancia y control de accesos',accent: '#1e3a8a', accentSoft: '#dbeafe' },
  servicios:      { icon: 'bi-gear',            title: 'Servicios Generales', subtitle: 'Áreas de apoyo del hospital',    accent: '#10b981', accentSoft: '#d1fae5' },
  perfil:         { icon: 'bi-person-circle',   title: 'Mi Perfil',           subtitle: 'Cuenta y preferencias',          accent: '#14b8a6', accentSoft: '#ccfbf1' }
};

export const subviews = {
  reportes:       { icon: 'bi-file-earmark-text',  label: 'Reportes' },
  informes:       { icon: 'bi-journal-text',       label: 'Informes' },
  solicitudes:    { icon: 'bi-send-check',         label: 'Solicitudes' },
  novedades:      { icon: 'bi-megaphone',          label: 'Novedades' },
  comunicados:    { icon: 'bi-envelope-paper',     label: 'Comunicados' },
  contrataciones: { icon: 'bi-person-plus',        label: 'Contrataciones' },
  inventario:     { icon: 'bi-clipboard-data',     label: 'Inventario' },
  perfiles:       { icon: 'bi-person-badge',       label: 'Perfiles' },
  historias:      { icon: 'bi-clipboard2-pulse',   label: 'Historias clínicas' },
  estadisticas:   { icon: 'bi-graph-up',           label: 'Estadísticas' }
};

export const subviewIcon = (key) => subviews[key]?.icon || 'bi-file-earmark';
