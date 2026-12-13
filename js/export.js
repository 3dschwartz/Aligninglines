// PNG/JPG-Export in voller Auflösung
import { state, $ } from './state.js';
import { warp } from './warp.js';

function save(type) {
  const im = warp(+$('#max').value), n = state.cropN;
  const t = document.createElement('canvas'); t.width = im.width; t.height = im.height;
  t.getContext('2d').putImageData(im, 0, 0);
  const x0 = Math.round(n[0] * im.width), y0 = Math.round(n[1] * im.height);
  const w = Math.max(1, Math.round(n[2] * im.width) - x0), h = Math.max(1, Math.round(n[3] * im.height) - y0);
  const o = document.createElement('canvas'); o.width = w; o.height = h;
  const c = o.getContext('2d');
  if (type === 'image/jpeg') { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); }
  c.drawImage(t, x0, y0, w, h, 0, 0, w, h);
  o.toBlob(b => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(b);
    a.download = state.fname + '_entzerrt.' + (type === 'image/png' ? 'png' : 'jpg'); a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }, type, .95);
}

export function initExport() {
  $('#dlp').onclick = () => save('image/png');
  $('#dlj').onclick = () => save('image/jpeg');
}
