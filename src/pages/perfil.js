import { Breadcrumb }   from '../components/breadcrumb/breadcrumb.js';
import { PageHeader }   from '../components/page-header/page-header.js';
import { Tabs }         from '../components/tabs/tabs.js';
import { FormSection }  from '../components/form-section/form-section.js';
import { toast }        from '../components/toast/toast.js';

export function perfil() {
  return {
    title: 'Mi perfil',
    subtitle: 'Cuenta y preferencias',
    html: `
      <div class="page">
        ${Breadcrumb([{ label: 'Inicio', href: '#/inicio' }, { label: 'Mi perfil' }])}
        ${PageHeader({ icon: 'bi-person-circle', title: 'Mi perfil', subtitle: 'Gestiona tu cuenta y preferencias' })}

        <div class="profile-header">
          <div class="profile-header__avatar">DA</div>
          <div>
            <h2 class="profile-header__name">Dr. Administrador</h2>
            <p class="profile-header__meta">
              <span><i class="bi bi-shield-check"></i> Administrador del sistema</span>
              <span><i class="bi bi-envelope"></i> admin@hospitalmq.gob.ve</span>
              <span><i class="bi bi-telephone"></i> +58 412-555-0001</span>
            </p>
          </div>
          <div class="profile-header__actions">
            <button class="btn btn--ghost btn--sm" data-action="placeholder"><i class="bi bi-pencil"></i> Editar</button>
          </div>
        </div>

        ${Tabs([
          { label: 'Información personal' },
          { label: 'Seguridad' },
          { label: 'Preferencias' },
          { label: 'Sesiones activas' }
        ], 0)}

        ${FormSection({
          title: 'Información personal',
          desc: 'Datos básicos que aparecen en tu perfil.',
          fields: [
            { label: 'Nombres',      name: 'nombres',   value: 'Dr.' },
            { label: 'Apellidos',    name: 'apellidos', value: 'Administrador' },
            { label: 'Documento',    name: 'doc',       value: 'V-12345678' },
            { label: 'Cargo',        name: 'cargo',     value: 'Administrador del sistema' },
            { label: 'Departamento', name: 'depto',     type: 'select', value: 'Sistema', options: ['Sistema', 'Dirección', 'Administración'] },
            { label: 'Teléfono',     name: 'tel',       value: '+58 412-555-0001' },
            { label: 'Correo',       name: 'email',     type: 'email', value: 'admin@hospitalmq.gob.ve', full: true }
          ]
        })}

        <div class="form-actions" style="margin-top: 24px">
          <button class="btn btn--ghost"  data-action="placeholder">Cancelar</button>
          <button class="btn btn--accent" data-action="save-profile">Guardar cambios</button>
        </div>
      </div>`,
    onMount(root) {
      root.querySelector('[data-action="save-profile"]')?.addEventListener('click', () => {
        toast({ type: 'success', msg: 'Cambios guardados (demo)' });
      });
    }
  };
}
