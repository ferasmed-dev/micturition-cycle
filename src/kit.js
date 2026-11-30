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

/** A reniform kidney outline centred near (0,0), ~120 × 180 units, hilum facing left (-x). */
export const KIDNEY = 'M10 -88 C 52 -88 66 -48 64 0 C 62 52 44 88 6 88 C -30 88 -50 64 -52 36 C -36 30 -30 18 -30 4 C -30 -12 -38 -24 -52 -30 C -48 -66 -24 -88 10 -88 Z';
/** Medullary pyramids inside KIDNEY, apices pointing to the hilum. */
export const PYRAMIDS = 'M44 -56 L-8 -20 L50 -26 Z M52 -6 L-6 4 L50 22 Z M40 46 L-8 22 L26 66 Z';
/** Renal pelvis and ureter start. */
export const PELVIS = 'M-52 -24 C -30 -20 -14 -10 -8 2 C -14 14 -30 22 -52 26 Z';

/** Small helpers that return SVG markup. */
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const label = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${esc(s)}</text>`;
export const arrowDefs = (id, colour) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${colour}"/></marker>`;
