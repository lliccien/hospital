import { Badge }       from '../components/badge/badge.js';
import { cellUser, cellActions } from '../components/data-table/data-table.js';
import { subviewIcon } from '../lib/icons.js';
import { moduleHub, tableListPage, timelinePage, solicitudesTablePage } from '../lib/page-templates.js';
import { reportesEnf } from '../data/reportes-enfermeria.js';
import { pacientes }   from '../data/pacientes.js';
import { novedades }   from '../data/novedades.js';

const prioBadge = (p) => ({
  alta:  { html: Badge('Alta','danger') },
  media: { html: Badge('Media','warning') },
  baja:  { html: Badge('Baja','success') }
}[p]);

export const enfermeria = {
  _hub: () => moduleHub('enfermeria', [
    { slug: 'reportes',    title: 'Reportes',    icon: subviewIcon('reportes'),    count: `${reportesEnf.length} hoy`,  desc: 'Reportes de evolución de pacientes y signos vitales.' },
    { slug: 'informes',    title: 'Informes',    icon: subviewIcon('informes'),    count: '6 turnos',                  desc: 'Cambios de guardia y entregas de turno.' },
    { slug: 'solicitudes', title: 'Solicitudes', icon: subviewIcon('solicitudes'), count: '4 pendientes',              desc: 'Insumos de farmacia y suministros.' },
    { slug: 'novedades',   title: 'Novedades',   icon: subviewIcon('novedades'),   count: '2 alertas',                 desc: 'Alertas del servicio de enfermería.' }
  ], [
    { icon: 'bi-people-fill',         label: 'Pacientes activos',    value: pacientes.length },
    { icon: 'bi-clipboard2-pulse',    label: 'Reportes hoy',         value: reportesEnf.length },
    { icon: 'bi-exclamation-triangle',label: 'Alta prioridad',       value: reportesEnf.filter(r => r.prioridad === 'alta').length },
    { icon: 'bi-person-arms-up',      label: 'Personal de guardia',  value: 12 }
  ]),

  reportes: () => tableListPage({
    modKey: 'enfermeria',
    slug: 'reportes',
    title: 'Reportes de evolución',
    subtitle: 'Notas de enfermería y signos vitales del día',
    headers: [
      { label: 'ID' }, { label: 'Paciente' }, { label: 'Hora' },
      { label: 'Enfermero(a)' }, { label: 'Vitales' }, { label: 'Prioridad' },
      { label: '', align: 'right' }
    ],
    rows: reportesEnf.map(r => [
      { html: `<span class="cell-primary">${r.id}</span>` },
      cellUser(r.paciente, `Hab. ${r.hab}`),
      r.fecha.split(' ')[1],
      cellUser(r.enfermero),
      { html: `<small class="cell-muted">TA ${r.ta} · FC ${r.fc} · SatO₂ ${r.sat}%</small>` },
      prioBadge(r.prioridad),
      cellActions([
        { icon: 'bi-eye',    label: 'Ver' },
        { icon: 'bi-pencil', label: 'Editar' }
      ])
    ]),
    filters: ['Todos', 'Alta prioridad', 'Pediatría', 'UCI'],
    primaryAction: 'Nuevo reporte'
  }),

  informes: () => tableListPage({
    modKey: 'enfermeria',
    slug: 'informes',
    title: 'Informes — Cambios de guardia',
    subtitle: 'Entrega y recepción de turnos',
    headers: [{ label: 'Código' }, { label: 'Tipo' }, { label: 'Personal' }, { label: 'Fecha y hora' }, { label: 'Estado' }, { label: '', align: 'right' }],
    rows: [
      ['INF-T01', 'Cambio de guardia · Turno mañana → tarde', 'Lic. Y. Romero → Lic. D. Rojas', '2026-04-29 14:00', { html: Badge('Completado','success') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ],
      ['INF-T02', 'Cambio de guardia · Turno tarde → noche',  'Lic. D. Rojas → Lic. M. Salas',  '2026-04-29 22:00', { html: Badge('Pendiente','warning') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }, { icon: 'bi-pencil', label: 'Editar' }]) ],
      ['INF-T03', 'Cambio de guardia · UCI noche → mañana',   'Lic. Salas → Lic. Romero',       '2026-04-29 06:00', { html: Badge('Completado','success') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ],
      ['INF-T04', 'Entrega de turno · Maternidad',             'Lic. Salas',                     '2026-04-28 22:00', { html: Badge('Completado','success') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ],
      ['INF-T05', 'Entrega de turno · Cirugía',                'Lic. Romero',                    '2026-04-28 14:00', { html: Badge('Completado','success') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ]
    ],
    filters: ['Todos', 'Mañana', 'Tarde', 'Noche'],
    primaryAction: 'Registrar entrega'
  }),

  solicitudes: () => solicitudesTablePage('enfermeria', 'Insumos y farmacia'),

  novedades: () => timelinePage({
    modKey: 'enfermeria',
    items: novedades.filter(n => /enferm|paciente|insumos|UCI/i.test(n.cuerpo) || n.tipo === 'Alerta').slice(0, 6)
  })
};
