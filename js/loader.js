// Bild laden: Klick, Drag & Drop, Einfügen
import { state, $ } from './state.js';

export function initLoader(onLoaded) {
  const drop = $('#drop'), fi = $('#file');
  const load = file => {
    state.fname = (file.name || 'foto').replace(/\.[^.]+$/, '');
    const im = new Image();
    im.onload = () => {
      state.img = im;
      const s = document.createElement('canvas'); s.width = im.naturalWidth; s.height = im.naturalHeight;
      const c = s.getContext('2d', { willReadFrequently: true }); c.drawImage(im, 0, 0);
      state.src = s; state.srcData = c.getImageData(0, 0, s.width, s.height);
      $('#app').hidden = false; drop.classList.add('small'); drop.firstChild.textContent = 'Anderes Foto laden …';
      onLoaded();
    };
    im.onerror = () => alert('Bild konnte nicht geladen werden.');
    im.src = URL.createObjectURL(file);
  };
  drop.onclick = () => fi.click();
  fi.onchange = () => fi.files[0] && load(fi.files[0]);
  ['dragover', 'dragenter'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.remove('over'); }));
  addEventListener('dragover', e => e.preventDefault());
  addEventListener('drop', e => { e.preventDefault(); const f = e.dataTransfer.files[0]; f && f.type.startsWith('image/') && load(f); });
  addEventListener('paste', ev => { const f = [...ev.clipboardData.files].find(f => f.type.startsWith('image/')); f && load(f); });
}
