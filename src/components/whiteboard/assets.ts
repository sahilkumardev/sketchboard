// Tells Excalidraw to load its fonts from this site (public/fonts, copied by
// scripts/copy-excalidraw-fonts.mjs) instead of a public CDN, so they can be
// cached and used offline.
//
// This must be the FIRST import of whiteboard-canvas.tsx: Excalidraw reads the
// path when its module loads, and imports run in the order they are written.

(
  window as Window & {
    EXCALIDRAW_ASSET_PATH?: string;
  }
).EXCALIDRAW_ASSET_PATH = "/";
