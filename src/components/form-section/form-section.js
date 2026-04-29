import { escapeHtml } from '../../lib/helpers.js';
import { FormField } from '../form-field/form-field.js';

export function FormSection({ title, desc = '', fields }) {
  return `
    <section class="form-section">
      <h3 class="form-section__title">${escapeHtml(title)}</h3>
      ${desc ? `<p class="form-section__desc">${escapeHtml(desc)}</p>` : ''}
      <div class="form-grid">
        ${Array.isArray(fields) ? fields.map(f => FormField(f)).join('') : fields}
      </div>
    </section>`;
}
