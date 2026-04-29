import { PageHeader }  from '../components/page-header/page-header.js';
import { KpiCard }     from '../components/kpi-card/kpi-card.js';
import { Timeline }    from '../components/timeline/timeline.js';
import { chartBar, chartLine } from '../components/chart/chart.js';
import { kpis, estadisticas, actividadReciente } from '../data/kpis.js';

export function inicio() {
  return {
    title: 'Inicio',
    subtitle: 'Panel general del sistema',
    html: `
      <div class="page">
        ${PageHeader({
          icon: 'bi-speedometer2',
          title: 'Buen día, Dr. Administrador',
          subtitle: 'Aquí tienes un resumen del hospital al día de hoy',
          actions: `
            <button class="btn btn--ghost btn--sm" data-action="placeholder"><i class="bi bi-calendar3"></i> Hoy</button>
            <button class="btn btn--accent btn--sm" data-action="placeholder"><i class="bi bi-download"></i> Reporte ejecutivo</button>
          `
        })}

        <div class="kpi-grid">
          ${KpiCard({ icon: 'bi-people-fill',      label: kpis.pacientesHoy.label,   value: kpis.pacientesHoy.value,   delta: kpis.pacientesHoy.delta,   deltaLabel: 'vs ayer' })}
          ${KpiCard({ icon: 'bi-hospital',          label: kpis.camasOcupadas.label,  value: kpis.camasOcupadas.value,  delta: kpis.camasOcupadas.delta,  deltaLabel: 'vs sem.' })}
          ${KpiCard({ icon: 'bi-bandaid',           label: kpis.cirugiasSemana.label, value: kpis.cirugiasSemana.value, delta: kpis.cirugiasSemana.delta, deltaLabel: 'vs sem. ant.' })}
          ${KpiCard({ icon: 'bi-exclamation-octagon',label:kpis.urgenciasHoy.label,   value: kpis.urgenciasHoy.value,   delta: kpis.urgenciasHoy.delta,   deltaLabel: 'vs ayer' })}
        </div>

        <div class="dashboard-grid">
          <div class="dashboard-card-group">
            <div class="chart-card">
              <div class="chart-card__header">
                <div>
                  <h3 class="chart-card__title">Pacientes atendidos · Últimos 7 días</h3>
                  <span class="chart-card__subtitle">Total semana: ${estadisticas.pacientesUltimos7Dias.values.reduce((a,b)=>a+b,0)}</span>
                </div>
                <button class="btn btn--ghost btn--sm" data-action="placeholder"><i class="bi bi-three-dots"></i></button>
              </div>
              <canvas id="chart-pacientes"></canvas>
            </div>

            <div class="chart-card">
              <div class="chart-card__header">
                <div>
                  <h3 class="chart-card__title">Ocupación hospitalaria · Mes</h3>
                  <span class="chart-card__subtitle">Promedio: 76%</span>
                </div>
                <button class="btn btn--ghost btn--sm" data-action="placeholder"><i class="bi bi-three-dots"></i></button>
              </div>
              <canvas id="chart-ocupacion"></canvas>
            </div>
          </div>

          <div class="dashboard-card-group">
            <div class="chart-card">
              <h3 class="chart-card__title" style="margin: 0 0 16px">Actividad reciente</h3>
              ${Timeline(actividadReciente.map(a => ({
                icon: a.icon,
                title: a.who,
                when:  a.when,
                body:  a.what,
                meta:  []
              })))}
            </div>
          </div>
        </div>

        <h3 class="section-title">Top diagnósticos del mes</h3>
        <div class="chart-card">
          <canvas id="chart-dx"></canvas>
        </div>
      </div>`,
    onMount(root) {
      const c1 = root.querySelector('#chart-pacientes');
      const c2 = root.querySelector('#chart-ocupacion');
      const c3 = root.querySelector('#chart-dx');
      if (c1) chartBar (c1, estadisticas.pacientesUltimos7Dias);
      if (c2) chartLine(c2, estadisticas.ocupacionMes);
      if (c3) chartBar (c3, estadisticas.diagnosticosTop5);
    }
  };
}
