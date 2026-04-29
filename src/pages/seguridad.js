import { Badge }       from '../components/badge/badge.js';
import { cellActions } from '../components/data-table/data-table.js';
import { subviewIcon } from '../lib/icons.js';
import { moduleHub, tableListPage, timelinePage, solicitudesTablePage } from '../lib/page-templates.js';
import { vehiculos }   from '../data/vehiculos.js';
import { novedades }   from '../data/novedades.js';
import { administracion } from './administracion.js';

const tipoBadge = (t) => ({
  'Particular': Badge('Particular','neutral'),
  'Ambulancia': Badge('Ambulancia','danger'),
  'Proveedor':  Badge('Proveedor','info')
}[t]);

const estadoVehiculo = (e) => e === 'dentro'
  ? Badge('Dentro','warning','bi-arrow-right-circle')
  : Badge('Salió', 'success','bi-check-circle');

export const seguridad = {
  _hub: () => moduleHub('seguridad', [
    { slug: 'reportes',    title: 'Reportes',    icon: subviewIcon('reportes'),    count: `${vehiculos.length} vehículos hoy`,desc: 'Control de vehículos y puertas de acceso.' },
    { slug: 'informes',    title: 'Informes',    icon: subviewIcon('informes'),    count: '5 escritos',                       desc: 'Informes escritos del personal de seguridad.' },
    { slug: 'solicitudes', title: 'Solicitudes', icon: subviewIcon('solicitudes'), count: '2 pendientes',                     desc: 'Insumos y equipos de seguridad.' },
    { slug: 'novedades',   title: 'Novedades',   icon: subviewIcon('novedades'),   count: '4 incidentes',                     desc: 'Alertas e incidentes de seguridad.' }
  ], [
    { icon: 'bi-car-front',          label: 'Vehículos hoy',      value: vehiculos.length },
    { icon: 'bi-arrow-right-circle', label: 'Dentro ahora',       value: vehiculos.filter(v => v.estado === 'dentro').length },
    { icon: 'bi-shield-check',       label: 'Personal en turno',  value: 4 },
    { icon: 'bi-exclamation-octagon',label: 'Incidentes mes',     value: 2 }
  ]),

  reportes: () => tableListPage({
    modKey: 'seguridad',
    slug: 'reportes',
    title: 'Reportes — Control de acceso',
    subtitle: 'Registro de vehículos en puerta del día',
    headers: [
      { label: 'Placa' }, { label: 'Tipo' }, { label: 'Conductor' },
      { label: 'Entrada' }, { label: 'Salida' }, { label: 'Motivo' },
      { label: 'Estado' }, { label: '', align: 'right' }
    ],
    rows: vehiculos.map(v => [
      { html: `<span class="cell-primary">${v.placa}</span>` },
      { html: tipoBadge(v.tipo) },
      v.conductor,
      v.entrada,
      v.salida,
      v.motivo,
      { html: estadoVehiculo(v.estado) },
      cellActions([{ icon: 'bi-eye', label: 'Ver' }])
    ]),
    filters: ['Todos', 'Particulares', 'Ambulancias', 'Proveedores', 'Aún dentro'],
    primaryAction: 'Registrar entrada'
  }),

  informes:    () => administracion.informes(),
  solicitudes: () => solicitudesTablePage('seguridad', 'Insumos y equipos de seguridad'),

  novedades: () => timelinePage({
    modKey: 'seguridad',
    items: novedades.filter(n => n.tipo === 'Incidente' || /seguridad|estaciona|visitante/i.test(n.cuerpo)).slice(0, 5)
  })
};
