export function notFound() {
  return {
    title: '404',
    subtitle: 'Página no encontrada',
    html: `
      <div class="page">
        <div class="error-page">
          <h1 class="error-page__code">404</h1>
          <h2>Página no encontrada</h2>
          <p>La ruta que solicitaste no existe o fue movida.</p>
          <a class="btn btn--primary" href="#/inicio"><i class="bi bi-house-door"></i> Volver al inicio</a>
        </div>
      </div>`
  };
}
