import { escapeHtml } from '../../lib/helpers.js';

export function TimelineItem({ icon = 'bi-circle-fill', title, when, body, meta = [] }) {
  return `
    <div class="timeline-item">
      <div class="timeline-item__dot"><i class="bi ${icon}"></i></div>
      <div class="timeline-item__content">
        <div class="timeline-item__head">
          <h4 class="timeline-item__title">${escapeHtml(title)}</h4>
          <span class="timeline-item__when">${escapeHtml(when)}</span>
        </div>
        <p class="timeline-item__body">${escapeHtml(body)}</p>
        ${meta.length
          ? `<div class="timeline-item__meta">${meta.map(m => `<span><i class="bi ${m.icon}"></i> ${escapeHtml(m.text)}</span>`).join('')}</div>`
          : ''
        }
      </div>
    </div>`;
}

export function Timeline(items) {
  return `<div class="timeline">${items.map(TimelineItem).join('')}</div>`;
}
