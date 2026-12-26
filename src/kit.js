// Drawing kit shared by the Simulario schematics.
// The drawing is built once per entity and language (stage), then each tick only changes attributes and
// text (set, txt). Because the SVG elements persist, CSS eases every change (see `.schematic [data-r]`
// in styles.css) instead of the picture jumping from one frame to the next.

export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1);
export const r1 = (v) => Math.round(v * 10) / 10;

/** Build the SVG once for `key`; return the elements marked data-r="name" as { name: element }. */
export function stage(box, key, build) {
  if (box.__stageKey !== key) {
    box.innerHTML = build();
    box.__stageKey = key;
    const refs = {};
    box.querySelectorAll('[data-r]').forEach((n) => { refs[n.dataset.r] = n; });
    box.__refs = refs;
  }
  return box.__refs;
}

/** Set attributes only when they change (numbers rounded to 0.1). `style` values set CSS properties. */
export function set(el, attrs) {
  if (!el) return;
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'style') { for (const [p, val] of Object.entries(v)) if (el.style[p] !== val) el.style[p] = val; continue; }
    const s = typeof v === 'number' ? String(r1(v)) : String(v);
    if (el.getAttribute(k) !== s) el.setAttribute(k, s);
  }
}
export function txt(el, s) { if (el && el.textContent !== String(s)) el.textContent = String(s); }
export function show(el, on, max = 1) { set(el, { opacity: on ? max : 0 }); }
/** Move/scale a group with a CSS transform so the change is eased. */
export function place(el, x, y, s = 1, sy = s) { set(el, { style: { transform: `translate(${r1(x)}px, ${r1(y)}px) scale(${Math.round(s * 1000) / 1000}, ${Math.round(sy * 1000) / 1000})` } }); }
/** Mark a structure as the site of the current disorder. */
export function hot(el, on) { if (el) el.classList.toggle('is-hot', !!on); }

/** Deterministic pseudo-random in [0, 1) so seeded positions never jump between ticks. */
export const seeded = (i, a = 1) => (((Math.sin(i * 12.9898 + a * 78.233) * 43758.5453) % 1) + 1) % 1;

/** File in assets/ (works from any page of the repo). */
export const asset = (f) => new URL(`../assets/${f}`, import.meta.url).href;

/** A reniform kidney outline centred near (0,0), ~120 × 180 units, hilum facing left (-x). */
export const KIDNEY = 'M10 -88 C 52 -88 66 -48 64 0 C 62 52 44 88 6 88 C -30 88 -50 64 -52 36 C -36 30 -30 18 -30 4 C -30 -12 -38 -24 -52 -30 C -48 -66 -24 -88 10 -88 Z';
/** Inside of a cut kidney, drawn over KIDNEY: medullary pyramids, sinus fat, renal artery and vein. */
export const KIDNEY_CUT = `<path d="M10 -80 C 46 -80 58 -44 56 0 C 54 48 38 80 8 80" fill="none" stroke="#8C2F2B" stroke-width=".7" stroke-dasharray="1.5 3" opacity=".7"/><path d="M-4.1 -25.7L26.5 -66.7Q18.4 -76.8 5.5 -75.9Z" fill="url(#gPyr)" stroke="#6E221E" stroke-width=".8"/><path d="M-1.7 -35.6L8.8 -74.4M-0.9 -35.2L12.4 -72.9M-0.0 -34.9L16.0 -71.3M0.8 -34.5L19.6 -69.7M1.6 -34.1L23.1 -68.2" stroke="#F0B4A6" stroke-width=".5" opacity=".6" fill="none"/><path d="M2.0 -21.3L43.4 -51.5Q38.6 -63.5 26.0 -66.5Z" fill="url(#gPyr)" stroke="#6E221E" stroke-width=".8"/><path d="M7.2 -30.0L28.8 -64.1M7.9 -29.4L31.7 -61.5M8.6 -28.8L34.7 -59.0M9.3 -28.2L37.6 -56.4M9.9 -27.6L40.6 -53.9" stroke="#F0B4A6" stroke-width=".5" opacity=".6" fill="none"/><path d="M6.4 -12.2L53.3 -23.6Q53.3 -36.6 42.7 -44.0Z" fill="url(#gPyr)" stroke="#6E221E" stroke-width=".8"/><path d="M13.8 -18.2L44.4 -40.7M14.3 -17.3L46.2 -37.3M14.7 -16.5L48.0 -33.8M15.1 -15.7L49.8 -30.3M15.5 -14.9L51.6 -26.9" stroke="#F0B4A6" stroke-width=".5" opacity=".6" fill="none"/><path d="M8.0 0.0L53.0 11.5Q59.0 0.0 53.0 -11.5Z" fill="url(#gPyr)" stroke="#6E221E" stroke-width=".8"/><path d="M17.0 -1.8L53.0 -7.8M17.0 -0.9L53.0 -3.9M17.0 0.0L53.0 0.0M17.0 0.9L53.0 3.9M17.0 1.8L53.0 7.8" stroke="#F0B4A6" stroke-width=".5" opacity=".6" fill="none"/><path d="M6.4 12.2L42.7 44.0Q53.3 36.6 53.3 23.6Z" fill="url(#gPyr)" stroke="#6E221E" stroke-width=".8"/><path d="M15.5 14.9L51.6 26.9M15.1 15.7L49.8 30.3M14.7 16.5L48.0 33.8M14.3 17.3L46.2 37.3M13.8 18.2L44.4 40.7" stroke="#F0B4A6" stroke-width=".5" opacity=".6" fill="none"/><path d="M2.0 21.3L26.0 66.5Q38.6 63.5 43.4 51.5Z" fill="url(#gPyr)" stroke="#6E221E" stroke-width=".8"/><path d="M9.9 27.6L40.6 53.9M9.3 28.2L37.6 56.4M8.6 28.8L34.7 59.0M7.9 29.4L31.7 61.5M7.2 30.0L28.8 64.1" stroke="#F0B4A6" stroke-width=".5" opacity=".6" fill="none"/><path d="M-4.1 25.7L5.5 75.9Q18.4 76.8 26.5 66.7Z" fill="url(#gPyr)" stroke="#6E221E" stroke-width=".8"/><path d="M1.6 34.1L23.1 68.2M0.8 34.5L19.6 69.7M-0.0 34.9L16.0 71.3M-0.9 35.2L12.4 72.9M-1.7 35.6L8.8 74.4" stroke="#F0B4A6" stroke-width=".5" opacity=".6" fill="none"/><path d="M-46 -29C-26 -27-10-22-2-12Q6 0-2 13C-10 22-26 28-46 32C-34 22-29 14-30 2C-30-12-36-22-46-29Z" fill="#F0D084" stroke="#C99A3E" stroke-width=".8"/><path d="M-54 -13C-38 -13-24-16-12-22M-24-17Q-8-12 4-6" fill="none" stroke="#D9483B" stroke-width="4.2" stroke-linecap="round"/><path d="M-54 -4C-38 -5-20-4-8 -2" fill="none" stroke="#3F72B5" stroke-width="5" stroke-linecap="round"/>`;
/** Medullary pyramids inside KIDNEY, apices pointing to the hilum. */
export const PYRAMIDS = 'M44 -56 L-8 -20 L50 -26 Z M52 -6 L-6 4 L50 22 Z M40 46 L-8 22 L26 66 Z';
/** Renal pelvis and ureter start. */
export const PELVIS = 'M-52 -24 C -30 -20 -14 -10 -8 2 C -14 14 -30 22 -52 26 Z';

/** Small helpers that return SVG markup. */
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const label = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${esc(s)}</text>`;
export const arrowDefs = (id, colour) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${colour}"/></marker>`;
