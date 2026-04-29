import { escapeHtml, initials } from '../../lib/helpers.js';
import { Badge } from '../badge/badge.js';

export function InboxItem({ from, subject, preview, when, unread = false, badge: b = null }) {
  return `
    <div class="inbox__item${unread ? ' is-unread' : ''}">
      <div class="inbox__avatar">${escapeHtml(initials(from))}</div>
      <div class="inbox__body">
        <p class="inbox__from">${escapeHtml(from)}</p>
        <h4 class="inbox__subject">${escapeHtml(subject)}</h4>
        <p class="inbox__preview">${escapeHtml(preview)}</p>
      </div>
      <div class="inbox__meta">
        <span>${escapeHtml(when)}</span>
        ${b ? Badge(b.text, b.variant) : ''}
      </div>
    </div>`;
}

export function Inbox(items) {
  return `<div class="inbox">${items.map(InboxItem).join('')}</div>`;
}
