// Rechte Ansicht: Live-Vorschau (max. 900 px) + Optionen
import { state, $ } from './state.js';
import { warp, autoCrop } from './warp.js';

const pv = $('#pv'), ctx = pv.getContext('2d');
let pending = false;

export function schedule() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => { pending = false; preview(); });
}

export function preview() {
  if (!state.src || !state.pts.length) return;
  const im = warp(900);
  let c = [0, 0, im.width, im.height];
  if ($('#crop').checked) {
    c = autoCrop(im); c = [c[0] + 1, c[1] + 1, c[2] - 1, c[3] - 1];
    if (c[2] <= c[0] || c[3] <= c[1]) c = [0, 0, im.width, im.height];
  }
  state.cropN = [c[0] / im.width, c[1] / im.height, c[2] / im.width, c[3] / im.height];
  const t = document.createElement('canvas'); t.width = im.width; t.height = im.height;
  t.getContext('2d').putImageData(im, 0, 0);
  pv.width = c[2] - c[0]; pv.height = c[3] - c[1];
  ctx.clearRect(0, 0, pv.width, pv.height);
  ctx.drawImage(t, c[0], c[1], pv.width, pv.height, 0, 0, pv.width, pv.height);
}

export function initPreview() {
  $('#crop').onchange = schedule;
  $('#asp').oninput = e => { $('#aspv').textContent = (+e.target.value).toFixed(2); schedule(); };
  $('#gridc').onchange = e => $('#grid').style.display = e.target.checked ? 'block' : 'none';
}
