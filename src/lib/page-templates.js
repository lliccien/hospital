/**
 * Plantillas reutilizables de páginas (DRY).
 * Cada plantilla devuelve {title, subtitle, html, onMount?} para el router.
 */

import { Breadcrumb }    from '../components/breadcrumb/breadcrumb.js';
import { PageHeader }    from '../components/page-header/page-header.js';
import { HubCard }       from '../components/hub-card/hub-card.js';
import { StatPill }      from '../components/stat-pill/stat-pill.js';
import { KpiCard }       from '../components/kpi-card/kpi-card.js';
import { DataTable, cellUser, cellActions } from '../components/data-table/data-table.js';
import { Badge }         from '../components/badge/badge.js';
import { Timeline }      from '../components/timeline/timeline.js';
import { Inbox }         from '../components/inbox/inbox.js';
import { FormField }     from '../components/form-field/form-field.js';
import { openModal, closeModal } from '../components/modal/modal.js';
import { toast }         from '../components/toast/toast.js';
import { modules, subviewIcon } from './icons.js';
import { solicitudes }   from '../data/solicitudes.js';

/* ------------------------------------------------------------------ */

export function modHeader(modKey, breadcrumbExtra = []) {
  const m = modules[modKey];
  const crumbs = [
    { label: 'Inicio', href: '#/inicio' },
    { label: m.title,  href: `#/${modKey}` },
    ...breadcrumbExtra
  ];
  return Breadcrumb(crumbs);
}

/**
 * Hub de un módulo (grid de tarjetas para cada sub-vista).
 */
export function moduleHub(modKey, items, stats = []) {
  const m = modules[modKey];

  const cards = items.map(it => HubCard({
    href:  `#/${modKey}/${it.slug}`,
    icon:  it.icon || subviewIcon(it.slug),
    title: it.title,
    count: it.count || '',
    desc:  it.desc
  })).join('');

  const statsHtml = stats.length
    ? `<div class="module-stats">${stats.map(s => StatPill(s)).join('')}</div>`
    : '';

  return {
    title: m.title,
    subtitle: m.subtitle,
    html: `
      <div class="page">
        ${Breadcrumb([{ label: 'Inicio', href: '#/inicio' }, { label: m.title }])}
        ${PageHeader({
          icon: m.icon,
          title: m.title,
          subtitle: m.subtitle,
          actions: `
            <button class="btn btn--ghost btn--sm" data-action="placeholder"><i class="bi bi-download"></i> Exportar</button>
            <button class="btn btn--accent btn--sm" data-action="placeholder"><i class="bi bi-plus-lg"></i> Nuevo</button>
          `
        })}
        ${statsHtml}
        <div class="module-hub">${cards}</div>
      </div>`
  };
}

/**
 * Página estándar de listado con tabla.
 */
export function tableListPage({
  modKey, slug, title, subtitle, headers, rows, filters,
  kpis = null, alertHtml = '', primaryAction = 'Nuevo registro'
}) {
  const m = modules[modKey];
  return {
    title: m.title,
    subtitle: subtitle || title,
    html: `
      <div class="page">
        ${modHeader(modKey, [{ label: title }])}
        ${PageHeader({
          icon: subviewIcon(slug),
          title,
          subtitle: subtitle || `Listado de ${title.toLowerCase()}`,
          actions: `
            <button class="btn btn--ghost btn--sm" data-action="placeholder"><i class="bi bi-funnel"></i> Filtros</button>
            <button class="btn btn--ghost btn--sm" data-action="placeholder"><i class="bi bi-download"></i> Exportar</button>
            <button class="btn btn--accent btn--sm" data-action="open-form"><i class="bi bi-plus-lg"></i> ${primaryAction}</button>
          `
        })}
        ${alertHtml}
        ${kpis ? `<div class="kpi-grid">${kpis.map(KpiCard).join('')}</div>` : ''}
        ${DataTable({ headers, rows, filters })}
      </div>`,
    onMount(root) {
      root.querySelector('[data-action="open-form"]')?.addEventListener('click', () => {
        openModal({
          title: primaryAction,
          body: `
            <p>Formulario de demostración — los cambios no se guardan en este demo.</p>
            ${FormField({ label: 'Título',  name: 'titulo',  placeholder: 'Ingresa un título', required: true, full: true })}
            ${FormField({ label: 'Detalle', name: 'detalle', type: 'textarea', placeholder: 'Detalle…',         full: true })}`,
          actions: `
            <button class="btn btn--ghost" data-modal-close>Cancelar</button>
            <button class="btn btn--accent" data-action="save-mock">Guardar</button>
          `
        });
        document.querySelector('[data-action="save-mock"]')?.addEventListener('click', () => {
          closeModal();
          toast({ type: 'success', msg: 'Registro creado (demo, no se persiste)' });
        });
      });
    }
  };
}

/**
 * Plantilla timeline / feed cronológico (novedades).
 */
export function timelinePage({ modKey, items, title = 'Novedades', subtitle = 'Alertas y cambios recientes' }) {
  const m = modules[modKey];

  const icons = {
    'Alerta':        'bi-exclamation-triangle-fill',
    'Notificación':  'bi-bell-fill',
    'Incidente':     'bi-shield-exclamation',
    'Mantenimiento': 'bi-tools',
    'Información':   'bi-info-circle-fill'
  };

  const tlItems = items.map(n => ({
    icon: icons[n.tipo] || 'bi-circle-fill',
    title: n.titulo,
    when: n.fecha,
    body: n.cuerpo,
    meta: [
      { icon: 'bi-person', text: n.autor },
      { icon: 'bi-flag',   text: `Prioridad ${n.prioridad}` },
      { icon: 'bi-tag',    text: n.tipo }
    ]
  }));

  return {
    title: m.title,
    subtitle: title,
    html: `
      <div class="page">
        ${modHeader(modKey, [{ label: title }])}
        ${PageHeader({
          icon: 'bi-megaphone',
          title,
          subtitle,
          actions: `
            <button class="btn btn--ghost btn--sm" data-action="placeholder"><i class="bi bi-funnel"></i> Filtrar por tipo</button>
            <button class="btn btn--accent btn--sm" data-action="placeholder"><i class="bi bi-plus-lg"></i> Nueva novedad</button>
          `
        })}
        ${Timeline(tlItems)}
      </div>`
  };
}

/**
 * Plantilla inbox (comunicados).
 */
export function inboxPage({ modKey, items, title = 'Comunicados', subtitle = 'Bandeja de entrada' }) {
  const m = modules[modKey];

  const inboxItems = items.map(c => ({
    from:    c.from,
    subject: c.asunto,
    preview: c.preview,
    when:    c.fecha,
    unread:  c.unread,
    badge:   { text: c.tipo, variant: c.tipo === 'Externo' ? 'info' : 'neutral' }
  }));

  const unread = items.filter(i => i.unread).length;

  return {
    title: m.title,
    subtitle: title,
    html: `
      <div class="page">
        ${modHeader(modKey, [{ label: title }])}
        ${PageHeader({
          icon: 'bi-envelope-paper',
          title,
          subtitle: `${unread} sin leer · ${items.length} totales`,
          actions: `
            <button class="btn btn--ghost btn--sm" data-action="placeholder"><i class="bi bi-archive"></i> Archivar</button>
            <button class="btn btn--accent btn--sm" data-action="placeholder"><i class="bi bi-pencil-square"></i> Redactar</button>
          `
        })}
        ${Inbox(inboxItems)}
      </div>`
  };
}

/**
 * Plantilla compartida para "Solicitudes" (presente en casi todos los módulos).
 */
export function solicitudesTablePage(modKey, contextLabel) {
  const stateMap = {
    'pendiente':  Badge('Pendiente','warning'),
    'aprobada':   Badge('Aprobada','info'),
    'en proceso': Badge('En proceso','warning'),
    'completada': Badge('Completada','success'),
    'rechazada':  Badge('Rechazada','danger')
  };
  const prioMap = {
    'alta':  Badge('Alta','danger'),
    'media': Badge('Media','warning'),
    'baja':  Badge('Baja','success')
  };

  const items = solicitudes;
  const rows = items.map(s => [
    { html: `<span class="cell-primary">${s.id}</span>` },
    s.tipo,
    s.detalle,
    cellUser(s.solicitante, s.depto),
    s.fecha,
    { html: prioMap[s.prioridad] },
    { html: stateMap[s.estado] },
    cellActions([
      { icon: 'bi-eye',      label: 'Ver' },
      { icon: 'bi-check-lg', label: 'Aprobar' },
      { icon: 'bi-x-lg',     label: 'Rechazar', danger: true }
    ])
  ]);

  return tableListPage({
    modKey,
    slug: 'solicitudes',
    title: `Solicitudes — ${contextLabel}`,
    subtitle: 'Solicitudes en seguimiento del módulo',
    headers: [
      { label: 'Código' }, { label: 'Tipo' }, { label: 'Detalle' },
      { label: 'Solicitante' }, { label: 'Fecha' },
      { label: 'Prioridad' }, { label: 'Estado' }, { label: '', align: 'right' }
    ],
    rows,
    filters: ['Todas', 'Pendientes', 'Aprobadas', 'Completadas', 'Rechazadas'],
    kpis: [
      { icon: 'bi-list-check',  label: 'Total',       value: items.length },
      { icon: 'bi-clock',       label: 'Pendientes',  value: items.filter(s => s.estado === 'pendiente').length },
      { icon: 'bi-check-circle',label: 'Aprobadas',   value: items.filter(s => s.estado === 'aprobada').length },
      { icon: 'bi-flag-fill',   label: 'Alta prio.',  value: items.filter(s => s.prioridad === 'alta').length }
    ],
    primaryAction: 'Nueva solicitud'
  });
}
