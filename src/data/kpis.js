/** KPIs del dashboard, estadísticas y feed de actividad. */

export const kpis = {
  pacientesHoy:    { value: 142,   delta: 8,  label: 'Pacientes atendidos hoy' },
  camasOcupadas:   { value: '78%', delta: 3,  label: 'Ocupación hospitalaria' },
  cirugiasSemana:  { value: 24,    delta: -5, label: 'Cirugías esta semana' },
  urgenciasHoy:    { value: 31,    delta: 12, label: 'Urgencias atendidas' },
  empleadosActivos:{ value: 312,   delta: 0,  label: 'Empleados activos' },
  inventarioAlerta:{ value: 7,     delta: 0,  label: 'Insumos bajo mínimo' }
};

export const estadisticas = {
  pacientesUltimos7Dias: { labels: ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'], values: [120, 132, 145, 138, 142, 95, 88] },
  cirugiasMes:           { labels: ['Sem 1','Sem 2','Sem 3','Sem 4'],           values: [22, 28, 30, 24] },
  ocupacionMes:          { labels: ['Sem 1','Sem 2','Sem 3','Sem 4'],           values: [72, 75, 80, 78] },
  diagnosticosTop5:      { labels: ['HTA','Diabetes','EPOC','Apendicitis','IAM'], values: [85, 64, 45, 38, 32] }
};

export const actividadReciente = [
  { icon: 'bi-person-plus',          who: 'Recepción',         what: 'Admisión nuevo paciente Roberto Díaz',    when: 'hace 12 min' },
  { icon: 'bi-clipboard2-pulse',     who: 'Dr. Pérez',          what: 'Nueva orden médica para María Hernández', when: 'hace 18 min' },
  { icon: 'bi-heart-pulse',          who: 'Lic. Romero',        what: 'Reporte de evolución José L. Pérez',      when: 'hace 25 min' },
  { icon: 'bi-tools',                 who: 'Mantenimiento',     what: 'Falla aire UCI-2 en proceso',             when: 'hace 1 h' },
  { icon: 'bi-shield-check',          who: 'Seguridad',         what: 'Cambio de turno completado',              when: 'hace 1 h' },
  { icon: 'bi-box-seam',              who: 'Bienes Nacionales', what: 'Inventario semanal completado',           when: 'hace 2 h' },
  { icon: 'bi-envelope-paper',        who: 'Dirección',         what: 'Comunicado: Reunión clínica viernes',     when: 'hace 3 h' },
  { icon: 'bi-send-check',            who: 'Enfermería',        what: 'Solicitud insumos aprobada',              when: 'hace 4 h' }
];
