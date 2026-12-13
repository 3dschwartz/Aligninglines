// Verdrahtung der Module
import { state } from './state.js';
import { initLoader } from './loader.js';
import { initEditor, resetPts, fit } from './editor.js';
import { initPreview, schedule } from './preview.js';
import { initExport } from './export.js';

state.onChange = schedule;
initEditor(); initPreview(); initExport();
initLoader(() => { resetPts(); fit(); });
