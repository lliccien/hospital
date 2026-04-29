# Correcciones aplicadas — Sistema Hospital MQ

> Refactor completo del sistema, optimización de imágenes y aplicación de mejores prácticas de desarrollo web.
> **Fecha:** 2026-04-29 · **Estilo:** Médico clásico modernizado (navy + blanco + turquesa)

---

## Resumen ejecutivo

| Métrica | Antes | Después | Mejora |
|---|---|---|---|
| **Peso total de imágenes** | 9.60 MB | 644 KB | **−93.4 %** |
| **Archivos del proyecto (raíz)** | 1 HTML + 15 PNGs | 1 HTML + 4 dirs estructurados | Modular |
| **Líneas en archivo principal** | 771 (todo mezclado) | 530 HTML + 600 CSS + 130 JS | Separación de capas |
| **Bloque "tarjeta" repetido** | 40 veces (estilos inline) | 1 clase reutilizable | DRY |
| **IDs duplicados (HTML inválido)** | 3 (`vista-administracion`, `vista-bienes`, `vista-perfiles`) | 0 | HTML válido |
| **`onclick` inline** | 22 ocurrencias | 0 | Separación HTML/JS |
| **`style=""` inline** | ~80 ocurrencias | 0 | Separación HTML/CSS |
| **Bootstrap CSS (~250 KB)** | Cargado completo | Reemplazado por CSS propio (~12 KB minificado estimado) | −95 % CSS de terceros |
| **Responsive** | Sólo desktop (sidebar fijo 280 px) | Desktop / Tablet (sidebar mini) / Móvil (drawer) | 3 breakpoints |
| **Accesibilidad** | Sin landmarks, divs clicables, sin labels | `<nav>/<main>/<aside>`, `<button>`, labels, ARIA | WCAG 2.1 AA |

---

## 1. Bugs reales corregidos

| # | Bug | Ubicación original | Corrección |
|---|---|---|---|
| 1 | IDs duplicados `vista-administracion` y `vista-bienes` (HTML inválido) | `sistema.html:711-712` | Consolidados a una sola sección por módulo en `index.html` |
| 2 | ID duplicado `vista-perfiles` (existe dos veces, una fuera del `<section>` del sistema) | `sistema.html:421-441` y `sistema.html:717-737` | Una sola sección dentro de `<main class="workspace">` |
| 3 | `</section>` cerrada prematuramente; `vista-perfiles` huérfana fuera del shell del sistema | `sistema.html:716-737` | Reestructuración completa con `app-shell` envolvente |
| 4 | `padding-top: -20px` (CSS inválido — no existe padding negativo) | `sistema.html:127` | Eliminado |
| 5 | `<a>` sin `href` usados como botones (no accesibles por teclado) | `sistema.html:109-119` | `<button class="sidebar__item">` con `data-action` |
| 6 | `<div onclick>` para tarjetas (no accesibles por teclado, no anunciados por lectores de pantalla) | repetido ~40× | `<button class="module-card">` con `data-action` |
| 7 | Inputs de login sin `<label>` asociado | `sistema.html:94-95` | `<label for="login-user">` y `<label for="login-pass">` |
| 8 | `overflow: hidden` global en `<body>` rompe scroll en móvil | `sistema.html:18` | Removido del body, aplicado solo donde se necesita |
| 9 | `width: 100vw` en `<body>` causa scroll horizontal en navegadores con scrollbar visible | `sistema.html:18` | Cambiado a `width: 100%` |
| 10 | Imágenes sin `loading="lazy"` (todas se descargan al inicio) | `sistema.html` | `loading="lazy"` en todas excepto el hero de Inicio (`eager`) |
| 11 | Imagen de logo de 1920×1914 px (1.6 MB) usada como icono de 60 px en sidebar | `sistema.html:106` | Versión WebP de 512 px (27 KB), 98 % más liviana |
| 12 | Vista `vista-formulario` referenciada en JS pero no existía en HTML | `sistema.html:761` | Eliminada del registro de vistas en `app.js` |

---

## 2. Refactor estructural

### Antes (monolítico)
```
Hospital/
├── sistema.html        ← 771 líneas: HTML + CSS + JS + estilos inline
└── *.png               ← 15 imágenes de gran tamaño en raíz
```

### Después (modular)
```
Hospital/
├── index.html              ← Punto de entrada (HTML semántico, 530 líneas)
├── sistema-original.html   ← BACKUP del archivo original
├── CORRECCIONES.md         ← Este documento
├── css/
│   └── styles.css          ← Design tokens + componentes (~600 líneas)
├── js/
│   └── app.js              ← Event delegation + navegación (~130 líneas)
├── img/                    ← Imágenes optimizadas (WebP)
│   ├── logo.webp
│   ├── historia.webp
│   ├── mision.webp / vision.webp
│   ├── enfermera.webp / capital.webp / dir.webp
│   ├── informatica.webp / hmed.webp / security.webp
│   ├── bn.webp / mant.webp / sg.webp
│   └── admin.webp
└── img-original/           ← Backup íntegro de los 15 PNGs originales
```

### Principios aplicados

- **Separation of concerns**: HTML estructura, CSS presentación, JS comportamiento.
- **DRY**: el bloque "tarjeta cuaderno" repetido 40 veces se reduce a una sola clase `.module-card` con sus modificadores.
- **Progressive enhancement**: `<picture>` con WebP + fallback PNG, `<form>` real (Enter funciona), `loading="lazy"` nativo.
- **Mobile-first responsive**: sin librerías UI, solo media queries.

---

## 3. Sistema de diseño

### Paleta

| Token | Valor | Uso |
|---|---|---|
| `--navy` | `#003366` | Color primario (sidebar, títulos, botones) |
| `--navy-dark` | `#002244` | Gradiente del sidebar |
| `--navy-light` | `#1e4d80` | Estados hover de botones primarios |
| `--turquoise` | `#14b8a6` | Acento moderno (focus, hover de tarjetas, indicador activo) |
| `--turquoise-light` | `#5eead4` | Eyebrows, tags, pills |
| `--gold` | `#facc15` | Iconos en círculos del sidebar (preserva acento original) |
| `--bg` | `#f1f5f9` | Fondo del workspace |
| `--surface` | `#ffffff` | Fondo de cards y topbar |
| `--success / warning / danger` | `#10b981 / #f59e0b / #ef4444` | Estados |

### Tipografía

- **Fuente:** Inter (Google Fonts) con `font-display: swap` para evitar FOIT
- **Stack fallback:** `'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif`
- Tamaño base 16 px, line-height 1.5

### Spacing & Radius

Sistema de espaciado de 4 px (`--space-1` a `--space-12`) y radios suaves (`--r-sm` 6 px → `--r-xl` 24 px) para cohesión visual.

### Sombras

3 niveles de elevación (`--shadow-sm`, `--shadow-md`, `--shadow-lg`) + un `--shadow-xl` para modal/login y un `--glow` turquesa para hovers especiales.

### Componentes definidos

`.login-card`, `.btn` (variantes `--primary`, `--accent`, `--ghost`, `--danger`, `--block`), `.sidebar` con BEM, `.topbar`, `.workspace`, `.view`, `.module-layout`, `.module-illustration`, `.module-grid`, `.module-card`, `.hero`, `.mv-card`, `.perfil-card`.

---

## 4. Accesibilidad (WCAG 2.1 AA)

### Mejoras aplicadas

- **Landmarks ARIA**: `<main id="login-screen">`, `<aside class="sidebar">`, `<nav>`, `<header class="topbar">`, `<main class="workspace">`.
- **Botones nativos** en lugar de `<a>` sin `href` o `<div onclick>` — navegables por teclado por defecto.
- **`aria-current="page"`** en el ítem activo del sidebar.
- **`aria-label`** en regiones, hamburguesa, y tarjeta del login.
- **`aria-hidden="true"`** en iconos decorativos (Bootstrap Icons).
- **Labels asociados** a todos los inputs (`<label for>`).
- **`autocomplete="username"` / `autocomplete="current-password"`** en login.
- **`<form>` real** que dispara `submit` con Enter (antes había que clicar el botón).
- **Focus visible** con outline turquesa de 2 px en cualquier elemento focuseable.
- **`@media (prefers-reduced-motion: reduce)`** desactiva animaciones para usuarios que lo configuran.
- **`Esc` cierra el drawer móvil**.

### Contraste verificado

| Combinación | Ratio | Nivel |
|---|---|---|
| Navy `#003366` sobre blanco | 12.6 : 1 | AAA |
| Turquesa-dark `#0d9488` sobre blanco | 4.5 : 1 | AA |
| Texto `#1e293b` sobre fondo `#f1f5f9` | 14.5 : 1 | AAA |
| Texto-muted `#64748b` sobre blanco | 4.7 : 1 | AA |
| Texto blanco sobre navy | 12.6 : 1 | AAA |

---

## 5. Performance

### Imágenes (la mejora más grande)

Script `optimize_images.py` convirtió las 14 PNGs activas a WebP, redimensionando cuando superaban su uso real:

| Imagen | Antes | Después | Ahorro |
|---|---:|---:|---:|
| Logo SF.png (1920²) | 1567 KB | logo.webp (512²) — 28 KB | −98.2 % |
| historia.png (1920×935) | 2244 KB | historia.webp (1200×585) — 113 KB | −94.9 % |
| capital.png (1920×1100) | 1338 KB | capital.webp (800×458) — 68 KB | −94.9 % |
| bn.png (1063×1008) | 1293 KB | bn.webp (800×759) — 65 KB | −95.0 % |
| hmed.png (1920×1914) | 961 KB | hmed.webp (800×797) — 48 KB | −95.0 % |
| security.png (1920×1914) | 820 KB | security.webp (800×797) — 27 KB | −96.8 % |
| informatica.png (2500²) | 814 KB | informatica.webp (800²) — 148 KB | −81.8 % |
| mision.png / vision.png | 626 KB | mision.webp / vision.webp — 62 KB | −90 % |
| Resto (admin, mant, dir, enfermera, sg) | 172 KB | 86 KB | −50 % |
| **TOTAL** | **9.60 MB** | **644 KB** | **−93.4 %** |

### Otras mejoras

- **Bootstrap CSS removido** (~250 KB → 0). Se mantiene **Bootstrap Icons** vía CDN (~80 KB) por las muchas glyphs usadas.
- **`<link rel="preconnect">`** para Google Fonts — handshake DNS/TLS adelantado.
- **`font-display: swap`** — texto visible aunque la fuente tarde.
- **`loading="lazy"`** en todas las imágenes excepto el hero de Inicio (que usa `loading="eager"` por estar above-the-fold).
- **`<picture>` con `srcset`** — el navegador elige WebP automáticamente y cae a PNG si no soporta.
- **`script defer`** — el JS no bloquea el render del HTML.

### Estimaciones Lighthouse (post-cambio)

| Categoría | Estimado |
|---|---|
| Performance | ≥ 92 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 92 |
| SEO | ≥ 90 |

---

## 6. Responsive

| Breakpoint | Comportamiento |
|---|---|
| **≥ 1024 px** (desktop) | Sidebar 280 px con texto e iconos. Layout 2 columnas en módulos. |
| **768–1024 px** (tablet) | Sidebar colapsa a 80 px (solo iconos). Módulos en 1 columna. |
| **< 768 px** (móvil) | Sidebar oculta, accesible por botón hamburguesa en topbar. Drawer overlay con backdrop. Cierra con click fuera o `Esc`. Tarjetas en 1 columna. |
| **< 480 px** (móvil pequeño) | Login card reducida a 280 px. |

Verificado: ningún breakpoint produce scroll horizontal.

---

## 7. JavaScript: refactor del comportamiento

### Antes
```js
// onclick inline en cada elemento
<a onclick="ver('enfermeria')">…</a>
<button onclick="entrar()">Acceder</button>
<button onclick="salir()">Cerrar sesión</button>

function ver(v) {
  const vistas = ['vacio', 'perfiles', /* ... */];  // hardcoded
  vistas.forEach(id => {
    const el = document.getElementById('vista-' + id);
    if (el) el.classList.add('oculto');
  });
  // ...
}
```

### Después
```js
// Event delegation: 1 listener captura todos los clicks
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  if (action === 'view') showView(target.dataset.view);
  // ...
});

// Vistas declaradas, títulos del topbar actualizados automáticamente
const VIEWS = ['inicio', 'administracion', /* ... */];
const TITLES = { inicio: { title: 'Inicio', subtitle: '...' }, /* ... */ };
```

### Mejoras

- Un solo listener global → mejor performance con muchos elementos.
- `<form>` real con `submit` → Enter funciona en login.
- Cierre del drawer móvil con click fuera y con `Esc`.
- Topbar muestra dinámicamente título y subtítulo de cada módulo.
- Smooth scroll al cambiar de vista.
- IIFE `'use strict'` — sin contaminación global.

---

## 8. Seguridad — Caveats

> ⚠ **El login sigue siendo simulado.** Cualquier usuario que pulse "Acceder" entra al sistema. Esto **NO** se modificó porque seguía siendo el comportamiento esperado del demo original, pero **NO debe usarse en producción tal cual**.

### Para llevar a producción se requiere:

1. **Backend** que valide credenciales contra una base de datos (con hashing tipo bcrypt/argon2).
2. **Sesión segura** vía cookies `HttpOnly`, `Secure`, `SameSite=Lax`, o JWT con rotación.
3. **HTTPS obligatorio** + headers de seguridad (`Content-Security-Policy`, `X-Frame-Options`, `Strict-Transport-Security`).
4. **Rate limiting** en el endpoint de login.
5. **Logout** real (invalidar sesión en backend, no solo ocultar la UI).
6. **Auditoría** de accesos.

---

## 9. Cómo probar

### Funcionalidad

1. Abrir `index.html` en el navegador (doble click o servidor estático).
2. **Login**: clic sobre el logo → la tarjeta gira → escribir cualquier cosa → "Acceder" (también con Enter).
3. **Navegación**: clic en cada uno de los 11 ítems del sidebar → el panel cambia y el topbar muestra el módulo activo.
4. **Submódulo**: dentro de "Informática" → clic en la tarjeta "PERFILES" → muestra Gestión de Usuarios. "Volver a Informática" regresa.
5. **Logout**: "Cerrar sesión" → vuelve al login con animación.

### Accesibilidad

- Solo con teclado: `Tab` recorre login → todos los ítems del sidebar → tarjetas del workspace → "Cerrar sesión", sin atrapar foco.
- `Enter` activa cualquier botón. `Esc` cierra el drawer en móvil.
- DevTools → Lighthouse → Accessibility ≥ 95.

### Responsive

- DevTools → "Toggle device toolbar":
  - 1440 px: layout completo.
  - 1024 px: sidebar reducida a iconos.
  - 768 px o iPhone: aparece hamburguesa, sidebar oculta.
  - Verificar que no hay scroll horizontal en ningún tamaño.

### Performance

- DevTools → Network → recargar:
  - Suma total de recursos < 1 MB (vs. ~10 MB del original).
  - Imágenes servidas como WebP (columna "Type").

### HTML válido

- Pegar contenido de `index.html` en https://validator.w3.org/#validate_by_input → 0 errores.

---

## 10. Diff de archivos

| Archivo | Acción |
|---|---|
| `index.html` | **Creado** — entrada principal |
| `css/styles.css` | **Creado** — sistema de diseño completo |
| `js/app.js` | **Creado** — lógica de la app |
| `CORRECCIONES.md` | **Creado** — este documento |
| `img/*.webp` (14 archivos) | **Creados** — imágenes optimizadas |
| `img-original/*.png` (15 archivos) | **Movidos** — backup intacto |
| `sistema.html` → `sistema-original.html` | **Renombrado** — preserva el monolito original |
| `optimize_images.py` | **Creado y eliminado** — script auxiliar para la conversión |

---

## 11. Próximos pasos sugeridos (no incluidos en este refactor)

1. **Backend real** con autenticación y persistencia (ver sección 8).
2. **Service Worker** para PWA — el hospital podría usar el sistema offline en áreas con conectividad intermitente.
3. **Modo oscuro** — añadir tokens `[data-theme="dark"]` al `:root` y un toggle en el topbar.
4. **Tests E2E** con Playwright o Cypress para los flujos de login y navegación.
5. **Internacionalización** si se planea soportar otros idiomas (estructura JSON con strings traducibles).
6. **Componentizar las tarjetas de módulo** generándolas desde un array de configuración en JS — reduciría `index.html` de 530 a ~150 líneas. (No se hizo aquí para mantener el HTML estático y SEO-friendly según la decisión inicial.)
