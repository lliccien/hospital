/**
 * Charts en <canvas> sin librerías externas.
 * Soporta devicePixelRatio y usa --module-accent dinámicamente.
 */

function getAccentColors() {
  const cs = getComputedStyle(document.documentElement);
  const accent     = cs.getPropertyValue('--module-accent').trim()      || '#14b8a6';
  const accentSoft = cs.getPropertyValue('--module-accent-soft').trim() || '#ccfbf1';
  return { accent, accentSoft };
}

function setupCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width  = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  return { ctx, w, h };
}

function drawGrid(ctx, padding, chartW, chartH, max) {
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padding.top + chartH * (i / 4);
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(padding.left + chartW, y);
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'right';
    const val = Math.round(max * (1 - i / 4));
    ctx.fillText(val, padding.left - 6, y + 3);
  }
}

export function chartBar(canvas, data) {
  const { ctx, w, h } = setupCanvas(canvas);
  const { accent, accentSoft } = getAccentColors();

  const padding = { top: 20, right: 16, bottom: 32, left: 36 };
  const chartW = w - padding.left - padding.right;
  const chartH = h - padding.top - padding.bottom;
  const max = Math.max(...data.values) * 1.15;
  const slot = chartW / data.values.length;
  const barWidth = slot * 0.6;
  const gap = slot * 0.4;

  drawGrid(ctx, padding, chartW, chartH, max);

  data.values.forEach((v, i) => {
    const x = padding.left + slot * i + gap / 2;
    const barH = (v / max) * chartH;
    const y = padding.top + chartH - barH;

    const grad = ctx.createLinearGradient(0, y, 0, y + barH);
    grad.addColorStop(0, accent);
    grad.addColorStop(1, accentSoft);
    ctx.fillStyle = grad;

    const r = 4;
    ctx.beginPath();
    ctx.moveTo(x, y + barH);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.lineTo(x + barWidth - r, y);
    ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + r);
    ctx.lineTo(x + barWidth, y + barH);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#64748b';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(data.labels[i], x + barWidth / 2, h - 12);
  });
}

export function chartLine(canvas, data) {
  const { ctx, w, h } = setupCanvas(canvas);
  const { accent } = getAccentColors();

  const padding = { top: 20, right: 16, bottom: 32, left: 36 };
  const chartW = w - padding.left - padding.right;
  const chartH = h - padding.top - padding.bottom;
  const max = Math.max(...data.values) * 1.15;

  drawGrid(ctx, padding, chartW, chartH, max);

  const stepX = chartW / (data.values.length - 1);
  const points = data.values.map((v, i) => ({
    x: padding.left + stepX * i,
    y: padding.top + chartH - (v / max) * chartH
  }));

  // Filled area
  const grad = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartH);
  grad.addColorStop(0, accent + '55');
  grad.addColorStop(1, accent + '00');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(points[0].x, padding.top + chartH);
  points.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.lineTo(points[points.length - 1].x, padding.top + chartH);
  ctx.closePath();
  ctx.fill();

  // Line
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();

  // Points
  points.forEach(p => {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.fillStyle = '#64748b';
  ctx.font = '11px Inter, sans-serif';
  ctx.textAlign = 'center';
  data.labels.forEach((l, i) => {
    ctx.fillText(l, points[i].x, h - 12);
  });
}
