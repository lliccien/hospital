import { subviewIcon } from '../lib/icons.js';
import { moduleHub, timelinePage, inboxPage, solicitudesTablePage } from '../lib/page-templates.js';
import { comunicados } from '../data/comunicados.js';
import { novedades }   from '../data/novedades.js';
import { administracion } from './administracion.js';

export const direccion = {
  _hub: () => moduleHub('direccion', [
    { slug: 'comunicados', title: 'Comunicados', icon: subviewIcon('comunicados'), count: '7 publicados',     desc: 'Comunicados oficiales internos y externos.' },
    { slug: 'informes',    title: 'Informes',    icon: subviewIcon('informes'),    count: '12 vigentes',      desc: 'Informes generales de gestión.' },
    { slug: 'solicitudes', title: 'Solicitudes', icon: subviewIcon('solicitudes'), count: '4 pendientes',     desc: 'Solicitudes elevadas a dirección.' },
    { slug: 'novedades',   title: 'Novedades',   icon: subviewIcon('novedades'),   count: '5 actualizaciones',desc: 'Cambios y decisiones recientes.' }
  ]),

  comunicados: () => inboxPage({ modKey: 'direccion', items: comunicados, title: 'Comunicados oficiales', subtitle: 'Internos y externos' }),
  informes:    () => administracion.informes(),
  solicitudes: () => solicitudesTablePage('direccion', 'Equipos e implementos'),
  novedades:   () => timelinePage({ modKey: 'direccion', items: novedades.slice(0, 7) })
};
