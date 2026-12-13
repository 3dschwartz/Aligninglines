// Linke Ansicht: Foto + 4 ziehbare Eckpunkte
import { state, $, PAD } from './state.js';

const HR = 11;
const view = $('#view'), ctx = view.getContext('2d');
let drag = -1;
const toV = p => [p[0] * state.sc + PAD, p[1] * state.sc + PAD];

export function resetPts() {
  const w = state.src.width, h = state.src.height, m = .03;
  state.pts = [[w * m, h * m], [w * (1 - m), h * m], [w * (1 - m), h * (1 - m)], [w * m, h * (1 - m)]];
  state.onChange();
}

export function fit() {
  const { src } = state, bw = $('#left').clientWidth - 22;
  state.sc = Math.min((bw - 2 * PAD) / src.width, (innerHeight * .72 - 2 * PAD) / src.height);
  view.width = Math.round(src.width * state.sc + 2 * PAD);
  view.height = Math.round(src.height * state.sc + 2 * PAD);
  draw();
}

export function draw() {
  const { img, src, sc } = state;
  ctx.clearRect(0, 0, view.width, view.height);
  ctx.fillStyle = '#8883'; ctx.fillRect(0, 0, view.width, view.height);
  ctx.drawImage(img, PAD, PAD, src.width * sc, src.height * sc);
  const v = state.pts.map(toV);
  ctx.lineWidth = 2; ctx.strokeStyle = '#ff2d55'; ctx.beginPath();
  v.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); ctx.stroke();
  v.forEach(p => { ctx.beginPath(); ctx.arc(p[0], p[1], HR, 0, 7); ctx.fillStyle = '#ff2d5599'; ctx.fill(); ctx.stroke(); });
  $('#info').textContent = src.width + ' × ' + src.height + ' px';
}

const ptr = e => { const r = view.getBoundingClientRect(); return [(e.clientX - r.left) * view.width / r.width, (e.clientY - r.top) * view.height / r.height]; };

export function initEditor() {
  view.addEventListener('pointerdown', e => {
    const [x, y] = ptr(e); let best = -1, bd = 1e9;
    state.pts.map(toV).forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = i; } });
    if (bd < 30) { drag = best; view.setPointerCapture(e.pointerId); }
  });
  view.addEventListener('pointermove', e => {
    if (drag < 0) return;
    const [x, y] = ptr(e), { sc, src } = state, p = PAD / sc;
    state.pts[drag] = [Math.max(-p, Math.min(src.width + p, (x - PAD) / sc)), Math.max(-p, Math.min(src.height + p, (y - PAD) / sc))];
    draw(); state.onChange();
  });
  view.addEventListener('pointerup', () => drag = -1);
  $('#reset').onclick = () => { resetPts(); draw(); };
  addEventListener('resize', () => state.img && fit());
}
