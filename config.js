// Settings for NYC Walks in 3D.
// This is the only file you need to edit.

window.NYW_CONFIG = {
  // Your Mapbox public token, from https://account.mapbox.com/access-tokens/
  // It starts with "pk.". Never put a secret "sk." token here.
  // Leave it empty and the page will ask for a token instead (saved in that browser only).
  // On the live GitHub Pages site it's filled in automatically from the MAPBOX_TOKEN
  // repository secret (see .github/workflows/deploy.yml), so keep it empty here.
  mapboxToken: "",

  // "default" gives the navy night city with warm lit windows (the reel's look).
  // "monochrome" is black and grey, and "faded" is a softer version of default.
  theme: "default",

  // Light snowfall on laptops and desktops (it's always off on phones, to keep them smooth).
  snow: true,

  // How sharp the map is drawn on high-resolution screens. 2 looks crisp.
  // If the fly-through feels choppy, change it to 1.
  maxPixelRatio: 2
};
