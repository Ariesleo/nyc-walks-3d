// Settings for NYC Walks in 3D.
// This is the only file you need to edit.

window.NYW_CONFIG = {
  // Your Mapbox public token, from https://account.mapbox.com/access-tokens/
  // It starts with "pk.". Never put a secret "sk." token here.
  // Leave it empty and the page will ask for a token instead (saved in that browser only).
  mapboxToken: "",

  // "monochrome" is the closest to the reel's navy look. "faded" and "default" show more color.
  theme: "monochrome",

  // Light snowfall on laptops and desktops (it's always off on phones, to keep them smooth).
  snow: true,

  // How sharp the map is drawn on high-resolution screens. 2 looks crisp.
  // If the fly-through feels choppy, change it to 1.
  maxPixelRatio: 2
};
