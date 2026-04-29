import { Badge }       from '../components/badge/badge.js';
import { cellUser, cellActions } from '../components/data-table/data-table.js';
import { subviewIcon } from '../lib/icons.js';
import { moduleHub, tableListPage, timelinePage, solicitudesTablePage } from '../lib/page-templates.js';
import { fallas }      from '../data/fallas.js';
import { novedades }   from '../data/novedades.js';
import { administracion } from './administracion.js';

const stateBadge = (s) => ({
  pendiente:    { html: Badge('Pendiente','danger') },
  'en proceso': { html: Badge('En proceso','warning') },
  completada:   { html: Badge('Completada','success') }
}[s]);

const prioPill = (p) => `<span class="priority priority--${p}">● ${p.toUpperCase()}</span>`;

export const mantenimiento = {
  _hub: () => moduleHub('mantenimiento', [
    { slug: 'reportes',    title: 'Reportes',    icon: subviewIcon('reportes'),    count: `${fallas.length} fallas`,    desc: 'Reportes de fallas y averías técnicas.' },
    { slug: 'informes',    title: 'Informes',    icon: subviewIcon('informes'),    count: '4 esta semana',              desc: 'Comunicados sobre estado de equipos.' },
    { slug: 'solicitudes', title: 'Solicitudes', icon: subviewIcon('solicitudes'), count: '6 pendientes',               desc: 'Equipos e implementos para reparación.' },
    { slug: 'novedades',   title: 'Novedades',   icon: subviewIcon('novedades'),   count: '3 alertas',                  desc: 'Eventos de mantenimiento del servicio.' }
  ], [
    { icon: 'bi-tools',        label: 'Fallas activas',     value: fallas.filter(f => f.estado !== 'completada').length },
    { icon: 'bi-check-circle', label: 'Resueltas mes',      value: fallas.filter(f => f.estado === 'completada').length },
    { icon: 'bi-clock',        label: 'Tiempo prom. resp.', value: '2.4h' }
  ]),

  reportes: () => tableListPage({
    modKey: 'mantenimiento',
    slug: 'reportes',
    title: 'Reportes de fallas y averías',
    subtitle: 'Tickets abiertos al área técnica',
    headers: [
      { label: 'Código' }, { label: 'Equipo' }, { label: 'Ubicación' }, { label: 'Prioridad' },
      { label: 'Estado' }, { label: 'Reportado por' }, { label: 'Fecha' }, { label: '', align: 'right' }
    ],
    rows: fallas.map(f => [
      { html: `<span class="cell-primary">${f.id}</span>` },
      f.equipo,
      f.ubicacion,
      { html: prioPill(f.prioridad) },
      stateBadge(f.estado),
      cellUser(f.reportadoPor),
      f.fecha,
      cellActions([
        { icon: 'bi-eye',      label: 'Ver' },
        { icon: 'bi-check-lg', label: 'Marcar resuelta' }
      ])
    ]),
    filters: ['Todos', 'Pendientes', 'En proceso', 'Completadas', 'Alta prioridad'],
    primaryAction: 'Reportar falla'
  }),

  informes:    () => administracion.informes(),
  solicitudes: () => solicitudesTablePage('mantenimiento', 'Equipos e implementos'),

  novedades: () => timelinePage({
    modKey: 'mantenimiento',
    items: novedades.filter(n => n.tipo === 'Mantenimiento' || /falla|aire|eléctric/i.test(n.cuerpo)).slice(0, 5)
  })
};
