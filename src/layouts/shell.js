/**
 * Shell de la aplicación: sidebar + main-area (topbar + workspace outlet).
 * El router renderiza páginas dentro de #workspace.
 */

import { Sidebar } from '../components/sidebar/sidebar.js';
import { Topbar }  from '../components/topbar/topbar.js';

export function mountShell(root) {
  root.innerHTML = `
    <div id="app-shell">
      ${Sidebar()}
      <div class="main-area">
        ${Topbar()}
        <main class="workspace" id="workspace"></main>
      </div>
    </div>
  `;
}
