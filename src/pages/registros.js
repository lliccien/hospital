import { Badge }        from '../components/badge/badge.js';
import { cellUser, cellActions } from '../components/data-table/data-table.js';
import { PageHeader }    from '../components/page-header/page-header.js';
import { KpiCard }       from '../components/kpi-card/kpi-card.js';
import { chartBar, chartLine } from '../components/chart/chart.js';
import { subviewIcon, modules } from '../lib/icons.js';
import { moduleHub, tableListPage, timelinePage, solicitudesTablePage, modHeader } from '../lib/page-templates.js';
import { pacientes }     from '../data/pacientes.js';
import { estadisticas }  from '../data/kpis.js';
import { novedades }     from '../data/novedades.js';

const estadoBadge = (e) => {
  const map = {
    'estable':         { html: Badge('Estable','success') },
    'crítico':          { html: Badge('Crítico','danger') },
    'observación':      { html: Badge('Observación','warning') },
    'post-operatorio':  { html: Badge('Post-Op','info') },
    'pre-quirúrgico':   { html: Badge('Pre-Qx','info') },
    'post-parto':       { html: Badge('Post-Parto','info') }
  };
  return map[e] || { html: Badge(e, 'neutral') };
};

export const registros = {
  _hub: () => moduleHub('registros', [
    { slug: 'historias',    title: 'Historias clínicas', icon: subviewIcon('historias'),    count: `${pacientes.length} pacientes`, desc: 'Historias clínicas de pacientes activos.' },
    { slug: 'estadisticas', title: 'Estadísticas',        icon: subviewIcon('estadisticas'), count: 'Mes actual',                    desc: 'Indicadores y reportes estadísticos.' },
    { slug: 'solicitudes',  title: 'Solicitudes',         icon: subviewIcon('solicitudes'),  count: '3 pendientes',                  desc: 'Insumos y suministros del archivo médico.' },
    { slug: 'novedades',    title: 'Novedades',           icon: subviewIcon('novedades'),    count: '2 hojas',                       desc: 'Hojas de novedades del archivo.' }
  ], [
    { icon: 'bi-clipboard2-pulse', label: 'Pacientes activos',    value: pacientes.length },
    { icon: 'bi-clock-history',    label: 'Ingresos hoy',          value: 8 },
    { icon: 'bi-arrow-up-circle',  label: 'Egresos hoy',           value: 5 },
    { icon: 'bi-file-medical',     label: 'Historias archivadas',  value: '3.214' }
  ]),

  historias: () => tableListPage({
    modKey: 'registros',
    slug: 'historias',
    title: 'Historias clínicas',
    subtitle: 'Pacientes con historia activa en el sistema',
    headers: [
      { label: 'ID' }, { label: 'Paciente' }, { label: 'Edad/Género' },
      { label: 'Diagnóstico' }, { label: 'Médico tratante' }, { label: 'Habitación' },
      { label: 'Estado' }, { label: '', align: 'right' }
    ],
    rows: pacientes.map(p => [
      { html: `<span class="cell-primary">${p.id}</span>` },
      cellUser(p.nombre, p.doc),
      `${p.edad} a · ${p.genero}`,
      p.dx,
      cellUser(p.medico),
      p.habitacion,
      estadoBadge(p.estado),
      cellActions([
        { icon: 'bi-folder2-open', label: 'Abrir historia' },
        { icon: 'bi-printer',      label: 'Imprimir' }
      ])
    ]),
    filters: ['Todos', 'Críticos', 'Observación', 'Post-Op', 'Pre-Qx'],
    primaryAction: 'Nueva historia'
  }),

  estadisticas: () => ({
    title: modules.registros.title,
    subtitle: 'Estadísticas del mes',
    html: `
      <div class="page">
        ${modHeader('registros', [{ label: 'Estadísticas' }])}
        ${PageHeader({
          icon: 'bi-graph-up',
          title: 'Estadísticas del mes',
          subtitle: 'Resumen de indicadores hospitalarios',
          actions: `<button class="btn btn--accent btn--sm" data-action="placeholder"><i class="bi bi-download"></i> Exportar</button>`
        })}

        <div class="kpi-grid">
          ${KpiCard({ icon: 'bi-people-fill',     label: 'Pacientes atendidos', value: '4.260', delta: 6,  deltaLabel: 'vs mes ant.' })}
          ${KpiCard({ icon: 'bi-bandaid',          label: 'Cirugías realizadas', value: '104',   delta: 12, deltaLabel: 'vs mes ant.' })}
          ${KpiCard({ icon: 'bi-hospital',         label: 'Ocupación promedio', value: '76%',   delta: 4,  deltaLabel: 'vs mes ant.' })}
          ${KpiCard({ icon: 'bi-arrow-down-circle',label: 'Mortalidad',          value: '1.2%',  delta: -8, deltaLabel: 'vs mes ant.' })}
        </div>

        <div class="dashboard-grid">
          <div class="chart-card">
            <h3 class="chart-card__title">Pacientes · Últimos 7 días</h3>
            <canvas id="stats-pacientes"></canvas>
          </div>
          <div class="chart-card">
            <h3 class="chart-card__title">Cirugías · Mes</h3>
            <canvas id="stats-cirugias"></canvas>
          </div>
        </div>

        <h3 class="section-title">Top 5 diagnósticos</h3>
        <div class="chart-card">
          <canvas id="stats-dx"></canvas>
        </div>
      </div>`,
    onMount(root) {
      chartLine(root.querySelector('#stats-pacientes'), estadisticas.pacientesUltimos7Dias);
      chartBar (root.querySelector('#stats-cirugias'),  estadisticas.cirugiasMes);
      chartBar (root.querySelector('#stats-dx'),        estadisticas.diagnosticosTop5);
    }
  }),

  solicitudes: () => solicitudesTablePage('registros', 'Insumos del archivo'),

  novedades: () => timelinePage({
    modKey: 'registros',
    items: novedades.slice(0, 5),
    title: 'Hojas de novedades',
    subtitle: 'Eventos del archivo médico'
  })
};
