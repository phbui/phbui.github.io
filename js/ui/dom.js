// The page's few fixed elements and its one question about size.
export const $ = s => document.querySelector(s);
export const query = new URLSearchParams(location.search);
// the browser may refuse to keep things, and the page works without it
export const stored = (key, value) => {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch {}
  return null;
};
// whether this browser can draw the model at all. It makes a context, so it is asked only after a failure
export const hasWebGL = () => !query.has('nogl') && !!document.createElement('canvas').getContext('webgl2');
const root = getComputedStyle(document.documentElement);
// the style sheet decides when the panel becomes a column, and says so in --wide
export const isWide = () => root.getPropertyValue('--wide').trim() === '1';
// and in --low that the picture is too low for the buttons to stand beside the table
export const isLow = () => root.getPropertyValue('--low').trim() === '1';
export const pageColour = name => root.getPropertyValue(`--${name}`).trim();
