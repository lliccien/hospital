import { Badge }       from '../components/badge/badge.js';
import { cellUser, cellActions } from '../components/data-table/data-table.js';
import { subviewIcon } from '../lib/icons.js';
import { moduleHub, tableListPage, timelinePage, solicitudesTablePage } from '../lib/page-templates.js';
import { usuarios }    from '../data/usuarios.js';
import { novedades }   from '../data/novedades.js';

const rolBadge = (rol) => Badge(rol, rol === 'Administrador' ? 'danger' : rol === 'Director' ? 'info' : 'neutral');

export const informatica = {
  _hub: () => moduleHub('informatica', [
    { slug: 'reportes',    title: 'Reportes',    icon: subviewIcon('reportes'),    count: '4 abiertos',                desc: 'Levantamientos técnicos y diagnósticos.' },
    { slug: 'informes',    title: 'Informes',    icon: subviewIcon('informes'),    count: '6 vigentes',                desc: 'Cambios de equipos y configuraciones.' },
    { slug: 'perfiles',    title: 'Perfiles',    icon: subviewIcon('perfiles'),    count: `${usuarios.length} usuarios`,desc: 'Gestión de usuarios y permisos del sistema.' },
    { slug: 'solicitudes', title: 'Solicitudes', icon: subviewIcon('solicitudes'), count: '5 pendientes',              desc: 'Asistencia técnica y nuevos equipos.' },
    { slug: 'novedades',   title: 'Novedades',   icon: subviewIcon('novedades'),   count: '3 alertas',                 desc: 'Avisos del área de tecnología.' }
  ], [
    { icon: 'bi-people',         label: 'Usuarios activos', value: usuarios.filter(u => u.activo).length },
    { icon: 'bi-pc-display',     label: 'Equipos',           value: 87 },
    { icon: 'bi-life-preserver', label: 'Tickets abiertos',  value: 5 },
    { icon: 'bi-cloud-check',    label: 'Uptime sistema',    value: '99.8%' }
  ]),

  reportes: () => tableListPage({
    modKey: 'informatica',
    slug: 'reportes',
    title: 'Reportes — Levantamiento técnico',
    subtitle: 'Diagnósticos, auditorías e inventarios técnicos',
    headers: [{ label: 'Código' }, { label: 'Descripción' }, { label: 'Responsable' }, { label: 'Fecha' }, { label: 'Estado' }, { label: '', align: 'right' }],
    rows: [
      ['LT-001', 'Levantamiento red piso 3',         'TSU. K. Bermúdez', '2026-04-29', { html: Badge('En proceso','warning') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ],
      ['LT-002', 'Diagnóstico estación admisión',    'Ing. L. Marrero',  '2026-04-28', { html: Badge('Completado','success') }, cellActions([{ icon: 'bi-file-earmark-pdf', label: 'PDF' }]) ],
      ['LT-003', 'Auditoría licencias software',      'Ing. L. Marrero',  '2026-04-26', { html: Badge('Completado','success') }, cellActions([{ icon: 'bi-file-earmark-pdf', label: 'PDF' }]) ],
      ['LT-004', 'Inventario equipos UCI',             'TSU. K. Bermúdez', '2026-04-25', { html: Badge('Completado','success') }, cellActions([{ icon: 'bi-file-earmark-pdf', label: 'PDF' }]) ],
      ['LT-005', 'Análisis red WiFi pacientes',        'TSU. K. Bermúdez', '2026-04-24', { html: Badge('En proceso','warning') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ]
    ],
    filters: ['Todos', 'Abiertos', 'Cerrados']
  }),

  informes: () => tableListPage({
    modKey: 'informatica',
    slug: 'informes',
    title: 'Informes — Cambios de equipos',
    subtitle: 'Trazabilidad de modificaciones de hardware',
    headers: [{ label: 'Código' }, { label: 'Cambio' }, { label: 'Equipos' }, { label: 'Fecha' }, { label: '', align: 'right' }],
    rows: [
      ['CE-001', 'Cambio impresora red administración',  'PC-118 → IM-09', '2026-04-29', cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ],
      ['CE-002', 'Reemplazo monitor recepción',           'MON-12 → MON-15','2026-04-28', cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ],
      ['CE-003', 'Actualización firmware switches',        'SW-1, SW-2',     '2026-04-26', cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ],
      ['CE-004', 'Nuevo servidor archivos',                'SRV-FILES-02',   '2026-04-22', cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ],
      ['CE-005', 'Migración correos a nuevo servidor',     '120 cuentas',    '2026-04-18', cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ]
    ],
    filters: ['Todos', 'Hardware', 'Software', 'Red']
  }),

  perfiles: () => tableListPage({
    modKey: 'informatica',
    slug: 'perfiles',
    title: 'Perfiles de usuarios',
    subtitle: 'Administración de usuarios y permisos del sistema',
    headers: [{ label: 'Usuario' }, { label: 'Rol' }, { label: 'Departamento' }, { label: 'Estado' }, { label: 'Último acceso' }, { label: '', align: 'right' }],
    rows: usuarios.map(u => [
      cellUser(u.nombre, `@${u.user}`),
      { html: rolBadge(u.rol) },
      u.depto,
      { html: u.activo ? '<span class="dot dot--success"></span>Activo' : '<span class="dot dot--neutral"></span>Inactivo' },
      u.ultimo,
      cellActions([
        { icon: 'bi-pencil', label: 'Editar' },
        { icon: 'bi-key',    label: 'Resetear contraseña' },
        { icon: 'bi-trash',  label: 'Eliminar', danger: true }
      ])
    ]),
    filters: ['Todos', 'Administradores', 'Médicos', 'Enfermería', 'Inactivos'],
    primaryAction: 'Crear usuario'
  }),

  solicitudes: () => solicitudesTablePage('informatica', 'Asistencia y equipos'),

  novedades: () => timelinePage({
    modKey: 'informatica',
    items: novedades.filter(n => /sistema|inform|equipo/i.test(n.cuerpo)).slice(0, 5).concat(novedades.slice(0, 2))
  })
};
