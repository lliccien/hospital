import { Badge }       from '../components/badge/badge.js';
import { cellUser, cellActions } from '../components/data-table/data-table.js';
import { subviewIcon } from '../lib/icons.js';
import { moduleHub, tableListPage, timelinePage, inboxPage, solicitudesTablePage } from '../lib/page-templates.js';
import { empleados }   from '../data/empleados.js';
import { comunicados } from '../data/comunicados.js';
import { novedades }   from '../data/novedades.js';

const tipoBadge = (t) => Badge(t, t === 'Tiempo completo' ? 'success' : 'info');

export const rrhh = {
  _hub: () => moduleHub('rrhh', [
    { slug: 'comunicados',    title: 'Comunicados',    icon: subviewIcon('comunicados'),    count: '4 publicados',                desc: 'Comunicados internos y externos al personal.' },
    { slug: 'contrataciones', title: 'Contrataciones', icon: subviewIcon('contrataciones'), count: `${empleados.length} empleados`,desc: 'Ingresos, egresos y movimientos de personal.' },
    { slug: 'solicitudes',    title: 'Solicitudes',    icon: subviewIcon('solicitudes'),    count: '5 pendientes',                desc: 'Asistencia y equipos del personal.' },
    { slug: 'novedades',      title: 'Novedades',      icon: subviewIcon('novedades'),      count: '3 formatos',                  desc: 'Formatos y novedades del personal.' }
  ], [
    { icon: 'bi-people',         label: 'Empleados activos', value: empleados.length },
    { icon: 'bi-person-plus',    label: 'Ingresos mes',       value: 3 },
    { icon: 'bi-person-dash',    label: 'Egresos mes',        value: 1 },
    { icon: 'bi-calendar-check', label: 'Vacaciones activas', value: 8 }
  ]),

  comunicados: () => inboxPage({ modKey: 'rrhh', items: comunicados.slice(0, 7), title: 'Comunicados RRHH', subtitle: 'Internos y externos' }),

  contrataciones: () => tableListPage({
    modKey: 'rrhh',
    slug: 'contrataciones',
    title: 'Personal contratado',
    subtitle: 'Empleados activos del hospital con tipo de vínculo',
    headers: [
      { label: 'ID' }, { label: 'Empleado' }, { label: 'Departamento' },
      { label: 'Ingreso' }, { label: 'Tipo' }, { label: 'Estado' }, { label: '', align: 'right' }
    ],
    rows: empleados.map(e => [
      { html: `<span class="cell-primary">${e.id}</span>` },
      cellUser(e.nombre, e.cargo),
      e.depto,
      e.fechaIngreso,
      { html: tipoBadge(e.tipo) },
      { html: Badge(e.estado, e.estado === 'activo' ? 'success' : 'neutral') },
      cellActions([
        { icon: 'bi-eye',                 label: 'Ver' },
        { icon: 'bi-pencil',              label: 'Editar' },
        { icon: 'bi-file-earmark-text',   label: 'Contrato' }
      ])
    ]),
    filters: ['Todos', 'Tiempo completo', 'Medio tiempo', 'Egresados'],
    primaryAction: 'Nueva contratación'
  }),

  solicitudes: () => solicitudesTablePage('rrhh', 'Asistencia y equipos del personal'),
  novedades:    () => timelinePage({ modKey: 'rrhh', items: novedades.slice(0, 6) })
};
