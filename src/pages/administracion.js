import { Badge }       from '../components/badge/badge.js';
import { StatPill }    from '../components/stat-pill/stat-pill.js';
import { cellActions } from '../components/data-table/data-table.js';
import { subviewIcon } from '../lib/icons.js';
import { moduleHub, tableListPage, timelinePage, solicitudesTablePage } from '../lib/page-templates.js';
import { novedades }   from '../data/novedades.js';

export const administracion = {
  _hub: () => moduleHub('administracion', [
    { slug: 'reportes',    title: 'Reportes',    icon: subviewIcon('reportes'),    count: '12 este mes',  desc: 'Reportes de asistencia externa y eventos administrativos.' },
    { slug: 'informes',    title: 'Informes',    icon: subviewIcon('informes'),    count: '8 vigentes',   desc: 'Escritos varios y memorandos administrativos.' },
    { slug: 'solicitudes', title: 'Solicitudes', icon: subviewIcon('solicitudes'), count: '5 pendientes', desc: 'Insumos de economato y suministros administrativos.' },
    { slug: 'novedades',   title: 'Novedades',   icon: subviewIcon('novedades'),   count: '3 alertas',    desc: 'Alertas del servicio y eventos administrativos.' }
  ], [
    { icon: 'bi-folder',       label: 'Documentos', value: '147' },
    { icon: 'bi-clock-history',label: 'Pendientes', value: '8' },
    { icon: 'bi-check-circle', label: 'Procesados', value: '139' }
  ]),

  reportes: () => tableListPage({
    modKey: 'administracion',
    slug: 'reportes',
    title: 'Reportes — Asistencia externa',
    subtitle: 'Registro de asistencias médicas fuera del hospital',
    headers: [{ label: 'Código' }, { label: 'Descripción' }, { label: 'Tipo' }, { label: 'Fecha' }, { label: 'Estado' }, { label: '', align: 'right' }],
    rows: [
      ['REP-001', 'Asistencia médica externa — Clínica San Pedro', { html: Badge('Externo','info') }, '2026-04-29', { html: Badge('Procesado','success') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }, { icon: 'bi-download', label: 'Descargar' }]) ],
      ['REP-002', 'Asistencia ambulatoria zona rural',              { html: Badge('Externo','info') }, '2026-04-28', { html: Badge('Procesado','success') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }, { icon: 'bi-download', label: 'Descargar' }]) ],
      ['REP-003', 'Visita médica programada — Esc. Bolivariana',    { html: Badge('Externo','info') }, '2026-04-26', { html: Badge('En revisión','warning') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }, { icon: 'bi-pencil', label: 'Editar' }]) ],
      ['REP-004', 'Apoyo en jornada de vacunación',                  { html: Badge('Externo','info') }, '2026-04-25', { html: Badge('Procesado','success') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }, { icon: 'bi-download', label: 'Descargar' }]) ],
      ['REP-005', 'Asistencia a evento deportivo municipal',          { html: Badge('Externo','info') }, '2026-04-24', { html: Badge('Procesado','success') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }, { icon: 'bi-download', label: 'Descargar' }]) ],
      ['REP-006', 'Visita de control sanitario',                      { html: Badge('Interno','neutral') }, '2026-04-23', { html: Badge('Borrador','warning') }, cellActions([{ icon: 'bi-pencil', label: 'Editar' }, { icon: 'bi-trash', label: 'Eliminar', danger: true }]) ]
    ],
    filters: ['Todos', 'Procesados', 'En revisión', 'Borrador']
  }),

  informes: () => tableListPage({
    modKey: 'administracion',
    slug: 'informes',
    title: 'Informes — Escritos varios',
    subtitle: 'Documentos administrativos formales',
    headers: [{ label: 'Código' }, { label: 'Asunto' }, { label: 'Autor' }, { label: 'Fecha' }, { label: 'Estado' }, { label: '', align: 'right' }],
    rows: [
      ['INF-001', 'Memo interno: Cambio de proveedor cafetería',     'Sandra Quintana',  '2026-04-28', { html: Badge('Aprobado','success') }, cellActions([{ icon: 'bi-file-earmark-pdf', label: 'PDF' }, { icon: 'bi-share', label: 'Compartir' }]) ],
      ['INF-002', 'Informe trimestral de gastos',                     'Sandra Quintana',  '2026-04-26', { html: Badge('Aprobado','success') }, cellActions([{ icon: 'bi-file-earmark-pdf', label: 'PDF' }]) ],
      ['INF-003', 'Solicitud de presupuesto adicional',                'Dr. Linares',       '2026-04-25', { html: Badge('En revisión','warning') }, cellActions([{ icon: 'bi-eye', label: 'Ver' }]) ],
      ['INF-004', 'Reporte de personal por departamento',              'RRHH',              '2026-04-22', { html: Badge('Aprobado','success') }, cellActions([{ icon: 'bi-file-earmark-pdf', label: 'PDF' }]) ],
      ['INF-005', 'Resumen de incidencias semanales',                  'Sandra Quintana',  '2026-04-20', { html: Badge('Aprobado','success') }, cellActions([{ icon: 'bi-file-earmark-pdf', label: 'PDF' }]) ]
    ],
    filters: ['Todos', 'Aprobados', 'En revisión', 'Borradores']
  }),

  solicitudes: () => solicitudesTablePage('administracion', 'Insumos economato'),

  novedades: () => timelinePage({
    modKey: 'administracion',
    items: novedades.filter(n => ['Notificación','Información','Mantenimiento'].includes(n.tipo)).slice(0, 8)
  })
};
