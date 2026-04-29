/**
 * Registro central de páginas. Se pasa al router.
 */

import { notFound }        from './404.js';
import { perfil }           from './perfil.js';
import { inicio }           from './inicio.js';
import { administracion }   from './administracion.js';
import { bienes }           from './bienes.js';
import { direccion }        from './direccion.js';
import { enfermeria }       from './enfermeria.js';
import { informatica }      from './informatica.js';
import { mantenimiento }    from './mantenimiento.js';
import { registros }        from './registros.js';
import { rrhh }             from './rrhh.js';
import { seguridad }        from './seguridad.js';
import { servicios }        from './servicios.js';

export const pages = {
  notFound,
  perfil,
  inicio,
  administracion,
  bienes,
  direccion,
  enfermeria,
  informatica,
  mantenimiento,
  registros,
  rrhh,
  seguridad,
  servicios
};
