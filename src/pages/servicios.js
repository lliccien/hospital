import { Badge }       from '../components/badge/badge.js';
import { cellUser, cellActions } from '../components/data-table/data-table.js';
import { subviewIcon } from '../lib/icons.js';
import { moduleHub, tableListPage, timelinePage, solicitudesTablePage } from '../lib/page-templates.js';
import { areasAtendidas } from '../data/areas-atendidas.js';
import { novedades }   from '../data/novedades.js';
import { administracion } from './administracion.js';

const stateBadge = (e) => ({
  'completada': Badge('Completada','success'),
  'en proceso': Badge('En proceso','warning'),
  'pendiente':  Badge('Pendiente','danger')
}[e]);

export const servicios = {
  _hub: () => moduleHub('servicios', [
    { slug: 'reportes',    title: 'Reportes',    icon: subviewIcon('reportes'),    count: `${areasAtendidas.length} áreas`, desc: 'Áreas atendidas con limpieza y servicios.' },
    { slug: 'informes',    title: 'Informes',    icon: subviewIcon('informes'),    count: '6 documentos',                  desc: 'Documentos del área de servicios generales.' },
    { slug: 'solicitudes', title: 'Solicitudes', icon: subviewIcon('solicitudes'), count: '4 pendientes',                  desc: 'Insumos y equipamiento de servicios.' },
    { slug: 'novedades',   title: 'Novedades',   icon: subviewIcon('novedades'),   count: '2 cartas',                      desc: 'Cartas y novedades del servicio.' }
  ], [
    { icon: 'bi-list-check',  label: 'Áreas hoy',     value: areasAtendidas.length },
    { icon: 'bi-check-circle',label: 'Completadas',   value: areasAtendidas.filter(a => a.estado === 'completada').length },
    { icon: 'bi-clock-history',label:'En proceso',    value: areasAtendidas.filter(a => a.estado === 'en proceso').length },
    { icon: 'bi-people',      label: 'Personal turno',value: 6 }
  ]),

  reportes: () => tableListPage({
    modKey: 'servicios',
    slug: 'reportes',
    title: 'Reportes — Áreas atendidas',
    subtitle: 'Registro diario de limpieza y servicios',
    headers: [
      { label: 'Código' }, { label: 'Área' }, { label: 'Tipo' },
      { label: 'Responsable' }, { label: 'Fecha y hora' }, { label: 'Estado' },
      { label: '', align: 'right' }
    ],
    rows: areasAtendidas.map(a => [
      { html: `<span class="cell-primary">${a.id}</span>` },
      a.area,
      a.tipo,
      cellUser(a.responsable),
      a.fecha,
      { html: stateBadge(a.estado) },
      cellActions([
        { icon: 'bi-eye',      label: 'Ver' },
        { icon: 'bi-check-lg', label: 'Marcar completada' }
      ])
    ]),
    filters: ['Todas', 'Completadas', 'En proceso', 'Pendientes'],
    primaryAction: 'Registrar atención'
  }),

  informes:    () => administracion.informes(),
  solicitudes: () => solicitudesTablePage('servicios', 'Insumos y equipamiento'),

  novedades: () => timelinePage({
    modKey: 'servicios',
    items: novedades.slice(0, 5),
    title: 'Cartas y novedades'
  })
};
