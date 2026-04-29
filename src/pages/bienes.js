import { Badge }       from '../components/badge/badge.js';
import { cellActions } from '../components/data-table/data-table.js';
import { subviewIcon } from '../lib/icons.js';
import { moduleHub, tableListPage, timelinePage, inboxPage, solicitudesTablePage } from '../lib/page-templates.js';
import { inventarioBN } from '../data/inventario.js';
import { comunicados }  from '../data/comunicados.js';
import { novedades }    from '../data/novedades.js';

const stateBadge = (s) => ({
  operativo:     { html: Badge('Operativo','success') },
  mantenimiento: { html: Badge('Mantenimiento','warning') },
  baja:          { html: Badge('Baja','danger') }
}[s]);

export const bienes = {
  _hub: () => moduleHub('bienes', [
    { slug: 'comunicados', title: 'Comunicados', icon: subviewIcon('comunicados'), count: '5 nuevos',                            desc: 'Comunicados internos y externos sobre activos.' },
    { slug: 'inventario',  title: 'Inventario',  icon: subviewIcon('inventario'),  count: `${inventarioBN.length} ítems`,        desc: 'Listado de bienes y equipos del hospital.' },
    { slug: 'solicitudes', title: 'Solicitudes', icon: subviewIcon('solicitudes'), count: '3 pendientes',                        desc: 'Solicitudes de equipos e implementos.' },
    { slug: 'novedades',   title: 'Novedades',   icon: subviewIcon('novedades'),   count: '2 alertas',                           desc: 'Cambios y movimientos de bienes.' }
  ], [
    { icon: 'bi-box-seam',     label: 'Total bienes',     value: inventarioBN.length },
    { icon: 'bi-check-circle', label: 'Operativos',       value: inventarioBN.filter(i => i.estado === 'operativo').length },
    { icon: 'bi-tools',        label: 'En mantenimiento', value: inventarioBN.filter(i => i.estado === 'mantenimiento').length },
    { icon: 'bi-x-circle',     label: 'Dados de baja',    value: inventarioBN.filter(i => i.estado === 'baja').length }
  ]),

  comunicados: () => inboxPage({
    modKey: 'bienes',
    items: comunicados.slice(0, 8),
    title: 'Comunicados',
    subtitle: 'Comunicaciones del área'
  }),

  inventario: () => tableListPage({
    modKey: 'bienes',
    slug: 'inventario',
    title: 'Inventario de bienes',
    subtitle: 'Activos del hospital con seguimiento individual',
    headers: [
      { label: 'Código' }, { label: 'Descripción' }, { label: 'Marca' }, { label: 'Ubicación' },
      { label: 'Estado' }, { label: 'Valor (USD)', align: 'right' }, { label: '', align: 'right' }
    ],
    rows: inventarioBN.map(i => [
      { html: `<span class="cell-primary">${i.codigo}</span>` },
      i.item,
      i.marca,
      i.ubicacion,
      stateBadge(i.estado),
      { html: `$${i.valor.toLocaleString('es-VE')}`, align: 'right' },
      cellActions([
        { icon: 'bi-eye',              label: 'Ver' },
        { icon: 'bi-pencil',           label: 'Editar' },
        { icon: 'bi-arrow-left-right', label: 'Trasladar' }
      ])
    ]),
    filters: ['Todos', 'Operativos', 'Mantenimiento', 'Baja'],
    primaryAction: 'Registrar bien'
  }),

  solicitudes: () => solicitudesTablePage('bienes', 'Equipos e implementos'),

  novedades: () => timelinePage({
    modKey: 'bienes',
    items: novedades.slice(0, 6),
    title: 'Novedades',
    subtitle: 'Movimientos y cambios de bienes'
  })
};
