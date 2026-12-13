# Fluchten richten

Perspektivkorrektur für Architekturfotos im Browser (4 Eckpunkte, automatischer Zuschnitt).
Nur über http(s) lauffähig (ES-Module), z. B. GitHub Pages oder `python -m http.server`.

| Datei | Zweck |
|---|---|
| `index.html` | Markup |
| `css/style.css` | Styling |
| `js/state.js` | gemeinsamer Zustand, `$`, `PAD` |
| `js/math.js` | Homographie, Zielgröße |
| `js/warp.js` | Entzerrung (bilinear), Auto-Zuschnitt |
| `js/editor.js` | Eckpunkt-Ansicht links |
| `js/preview.js` | Live-Vorschau rechts, Optionen |
| `js/export.js` | PNG/JPG-Export |
| `js/loader.js` | Bild laden (Drop/Paste/Klick) |
| `js/main.js` | Verdrahtung |
