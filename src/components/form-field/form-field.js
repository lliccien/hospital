import { escapeHtml } from '../../lib/helpers.js';

export function FormField({
  type = 'text',
  label,
  name,
  value = '',
  placeholder = '',
  required = false,
  hint = '',
  options = null,
  full = false,
  rows = 4
}) {
  const id = `f-${name}-${Math.random().toString(36).slice(2, 8)}`;
  let control;

  if (type === 'textarea') {
    control = `<textarea id="${id}" name="${name}" rows="${rows}" placeholder="${escapeHtml(placeholder)}"${required ? ' required' : ''}>${escapeHtml(value)}</textarea>`;
  } else if (type === 'select') {
    const opts = (options || []).map(o => {
      const v = typeof o === 'object' ? o.value : o;
      const l = typeof o === 'object' ? o.label : o;
      return `<option value="${escapeHtml(v)}"${v === value ? ' selected' : ''}>${escapeHtml(l)}</option>`;
    }).join('');
    control = `<select id="${id}" name="${name}"${required ? ' required' : ''}>${opts}</select>`;
  } else {
    control = `<input type="${type}" id="${id}" name="${name}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}"${required ? ' required' : ''}>`;
  }

  return `
    <div class="field${full ? ' field--full' : ''}">
      <label for="${id}">${escapeHtml(label)}${required ? ' *' : ''}</label>
      ${control}
      ${hint ? `<small class="field__hint">${escapeHtml(hint)}</small>` : ''}
    </div>`;
}
