// Gemeinsamer Zustand + Helfer
export const $ = s => document.querySelector(s);
export const PAD = 40;           // Rand um das Bild im Editor (px)
export const state = {
  img: null, src: null, srcData: null,   // Bild, Quell-Canvas, Pixeldaten
  pts: [],                               // 4 Eckpunkte in Bildkoordinaten (TL,TR,BR,BL)
  sc: 1,                                 // Anzeige-Skalierung des Editors
  fname: 'foto',
  cropN: [0, 0, 1, 1],                   // normierter Zuschnitt aus der Vorschau
  onChange: () => {},                    // Hook: Eckpunkte/Optionen geändert
};
