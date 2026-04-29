# Hospital Médico Quirúrgico — Sistema interno

> Aplicación web profesional con **arquitectura modular tipo Astro** (componentes coubicados con su CSS, ES Modules nativos, sin build step).
> **Sin login** — arranca directamente en el dashboard.

---

## Inicio rápido

```bash
cd Hospital
python -m http.server 8765
```
Abre **http://localhost:8765/** — verás directamente el dashboard.

> ⚠ ES Modules requieren un servidor HTTP. Abrir `index.html` con doble click no funcionará por las restricciones CORS de `file://`.

---

## Arquitectura

Inspirada en Astro: **un componente = una carpeta** con su propio `.js` y `.css`.

```
Hospital/
├── index.html                       Entry mínimo (~25 líneas)
│
├── src/
│   ├── main.js                      Bootstrap: monta shell + router
│   │
│   ├── layouts/
│   │   └── shell.js                 Sidebar + Topbar + outlet (#workspace)
│   │
│   ├── components/                  Cada componente en su propia carpeta
│   │   ├── alert/
│   │   │   ├── alert.js             export function Alert(...)
│   │   │   └── alert.css
│   │   ├── badge/
│   │   ├── breadcrumb/
│   │   ├── chart/                   chartBar, chartLine (canvas vanilla)
│   │   ├── data-table/              + cellUser, cellActions, cellBadge helpers
│   │   ├── detail-list/
│   │   ├── empty-state/
│   │   ├── form-field/
│   │   ├── form-section/
│   │   ├── hub-card/
│   │   ├── inbox/
│   │   ├── kpi-card/
│   │   ├── modal/                   openModal, closeModal
│   │   ├── page-header/
│   │   ├── sidebar/                 Layout component
│   │   ├── stat-pill/
│   │   ├── tabs/
│   │   ├── timeline/
│   │   ├── toast/                   toast({type, msg})
│   │   └── topbar/                  Layout component
│   │
│   ├── pages/                       1 archivo por módulo
│   │   ├── index.js                 Registro central de páginas
│   │   ├── inicio.js                Dashboard
│   │   ├── perfil.js
│   │   ├── 404.js
│   │   ├── administracion.js        export const administracion = { _hub, reportes, ... }
│   │   ├── bienes.js
│   │   ├── direccion.js
│   │   ├── enfermeria.js
│   │   ├── informatica.js
│   │   ├── mantenimiento.js
│   │   ├── registros.js
│   │   ├── rrhh.js
│   │   ├── seguridad.js
│   │   └── servicios.js
│   │
│   ├── data/                        1 archivo por dominio
│   │   ├── pacientes.js
│   │   ├── empleados.js
│   │   ├── solicitudes.js
│   │   ├── reportes-enfermeria.js
│   │   ├── novedades.js
│   │   ├── comunicados.js
│   │   ├── inventario.js
│   │   ├── fallas.js
│   │   ├── vehiculos.js
│   │   ├── usuarios.js
│   │   ├── areas-atendidas.js
│   │   └── kpis.js
│   │
│   ├── lib/
│   │   ├── router.js                Hash router (#/<modulo>/<subvista>)
│   │   ├── icons.js                 modules + subviews + colores por módulo
│   │   ├── helpers.js               escapeHtml, initials, $, $$
│   │   └── page-templates.js        moduleHub, tableListPage, timelinePage, inboxPage, solicitudesTablePage
│   │
│   └── styles/
│       ├── tokens.css               Variables CSS (color, spacing, etc.)
│       ├── reset.css                Reset global
│       ├── layout.css               Shell, workspace, btn, responsive
│       └── main.css                 Entry — hace @import de TODO lo anterior
│
├── img/                             Imágenes optimizadas (WebP)
└── README.md                        Este archivo
```

---

## Cómo funciona

### Importaciones ES Module

```js
// src/pages/inicio.js
import { PageHeader }  from '../components/page-header/page-header.js';
import { KpiCard }     from '../components/kpi-card/kpi-card.js';
import { kpis }        from '../data/kpis.js';

export function inicio() {
  return {
    title: 'Inicio',
    html: `<div class="page">${KpiCard({...})}</div>`
  };
}
```

### CSS coubicado, importado central

```css
/* src/styles/main.css */
@import "./tokens.css";
@import "./reset.css";
@import "./layout.css";
@import "../components/badge/badge.css";
@import "../components/kpi-card/kpi-card.css";
/* ... */
```

### Bootstrap minimal

```js
// src/main.js
import { mountShell } from './layouts/shell.js';
import { initRouter } from './lib/router.js';
import { pages }      from './pages/index.js';

mountShell(document.getElementById('app'));
initRouter(pages);
```

---

## Convención: cada componente exporta una función

```js
// src/components/kpi-card/kpi-card.js
import { escapeHtml } from '../../lib/helpers.js';

export function KpiCard({ icon, label, value, delta }) {
  return `<article class="kpi-card">…</article>`;
}
```

```css
/* src/components/kpi-card/kpi-card.css */
.kpi-card { /* ... */ }
```

---

## Mapa de rutas

Todas usan hash routing (sin servidor de rutas).

| Ruta | Página |
|---|---|
| `#/inicio` | Dashboard con KPIs, gráficos, actividad |
| `#/perfil` | Mi perfil con tabs y formulario |
| `#/administracion` | Hub Administración |
| `#/administracion/reportes` | Asistencia externa |
| `#/administracion/informes` | Escritos varios |
| `#/administracion/solicitudes` | Insumos economato |
| `#/administracion/novedades` | Timeline |
| `#/bienes/inventario` | 20 ítems con marca, estado, valor |
| `#/enfermeria/reportes` | Reportes con signos vitales |
| `#/informatica/perfiles` | Gestión de usuarios |
| `#/mantenimiento/reportes` | Fallas con prioridad |
| `#/registros/historias` | 20 historias clínicas |
| `#/registros/estadisticas` | Dashboard de estadísticas |
| `#/rrhh/contrataciones` | 20 empleados |
| `#/seguridad/reportes` | Control vehicular |
| `#/servicios/reportes` | Áreas atendidas |
| `#/cualquier-cosa-no-existente` | 404 |

Cada uno de los 11 módulos tiene su `_hub` + 4-5 sub-vistas. **51 vistas únicas.**

---

## Color por módulo

Cada módulo aplica un acento único al cambiar de ruta (`--module-accent` se actualiza dinámicamente desde `router.js`):

| Módulo | Color | Hex |
|---|---|---|
| Inicio | Turquesa | `#14b8a6` |
| Administración | Ámbar | `#f59e0b` |
| Bienes Nacionales | Cyan | `#06b6d4` |
| Dirección | Azul | `#3b82f6` |
| Enfermería | Rosa | `#ec4899` |
| Informática | Índigo | `#6366f1` |
| Mantenimiento | Naranja | `#f97316` |
| Registros Médicos | Rojo médico | `#dc2626` |
| RRHH | Violeta | `#8b5cf6` |
| Seguridad | Navy intenso | `#1e3a8a` |
| Servicios Generales | Verde | `#10b981` |

Esto colorea KPIs, badges, tabs, hub-cards, gráficos, focus de inputs, etc.

---

## Atajos de teclado

| Tecla | Acción |
|---|---|
| `⌘K` / `Ctrl+K` | Enfocar buscador global |
| `Esc` | Cerrar modal / drawer móvil |
| `Tab` / `Enter` | Navegación accesible |

---

## Responsive

| Breakpoint | Comportamiento |
|---|---|
| ≥ 1024 px | Sidebar 280 px, búsqueda visible, layouts 2 columnas |
| 768–1024 px | Sidebar 80 px (solo iconos), búsqueda oculta |
| < 768 px | Sidebar drawer + hamburguesa, todo en 1 columna |

---

## Limitaciones (intencional, según alcance)

- **Sin persistencia** — "Guardar" muestra toast pero no graba nada.
- **Búsqueda y filtros visuales** — los chips y el campo de búsqueda en tablas no filtran.
- **Acciones de fila** — ver/editar/eliminar muestran toast informativo.
- **Sin login** — ya no existe pantalla de inicio de sesión; la app arranca en el dashboard directamente (decisión consciente para acelerar el demo).

---

## Para llevar a producción

1. **Backend** que sirva los datos hoy hardcoded en `src/data/*.js`. Reemplazar `import { pacientes } from '../data/pacientes.js'` por `await api.pacientes()`.
2. **Autenticación real** (re-introducir login con sesión + JWT/cookies).
3. **Filtros funcionales** — `data-table.js` ya emite los chips, falta cablear con un store.
4. **Build step opcional** — Vite o esbuild para minificar y bundlear (la estructura ya es ES Module compatible).
5. **Tests** — Playwright para los flujos navegacionales.

---

## Métricas

| | Valor |
|---|---|
| **Archivos totales** | 70+ (51 JS + 23 CSS + 1 HTML + docs) |
| **Componentes** | 20 (cada uno con .js + .css) |
| **Páginas** | 13 archivos · 51 vistas renderables |
| **Datasets** | 12 archivos · ~210 ítems |
| **Frameworks** | 0 (solo Bootstrap Icons via CDN) |
| **Build step** | Ninguno — funciona en cualquier servidor estático |
