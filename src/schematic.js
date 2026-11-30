// Schematic: a sagittal pelvis wired to the neuraxis. Cortex, pontine micturition centre and the spinal cord
// (T10–L2 sympathetic, S2–S4 parasympathetic and somatic) send the hypogastric, pelvic and pudendal nerves to
// the bladder, neck and pelvic floor. The bladder changes size with volume, its wall thickens with detrusor
// pressure, the neck opens and the stream widens with flow; Pabd + Pdet = Pves bars sit on the right.
// The SVG is built once per entity and language and then only updated, so every change is eased.
import { stage, set, txt, show, place, hot, clamp, esc } from './kit.js';

const BLADDER = 'M0 0 C -58 -4 -96 -40 -96 -96 C -96 -158 -50 -190 0 -190 C 50 -190 96 -158 96 -96 C 96 -40 58 -4 0 0 Z';
const NX = 360, NY = 262; // bladder neck

function build(e, tr) {
  const L = (k) => esc(tr(`schem.${k}`));
  const bar = (id, x, label) => `<rect data-r="${id}" x="${x}" y="330" width="30" height="0" rx="4"/>
    <text x="${x + 15}" y="352" text-anchor="middle" class="small">${label}</text>
    <text data-r="${id}V" x="${x + 15}" y="320" text-anchor="middle" class="val"></text>`;
  return `<svg viewBox="0 0 720 420" role="img" aria-label="${L('aria')}">
  <!-- neuraxis -->
  <g data-r="cortex">
    <path d="M24 44 C 22 18 50 6 74 8 C 100 6 122 22 118 46 C 116 66 96 74 72 72 C 46 74 26 66 24 44 Z" fill="var(--tissue)" stroke="var(--tissue-line)" stroke-width="1.5"/>
    <path d="M40 30 C 52 22 60 38 72 28 C 84 20 92 36 104 30 M36 50 C 50 42 62 58 76 48 C 90 40 98 56 110 48" fill="none" stroke="var(--tissue-line)" opacity=".7"/>
    <text x="128" y="36" class="small">${L('cortex')}</text>
  </g>
  <g data-r="pons"><circle cx="72" cy="94" r="11" fill="var(--surface)" stroke="var(--tissue-line)" stroke-width="1.5"/>
    <text x="90" y="98" class="small">${L('pontino')}</text></g>
  <path data-r="ponsX" d="M64 86 l16 16 M80 86 l-16 16" stroke="var(--hot)" stroke-width="3" opacity="0"/>
  <rect x="64" y="106" width="16" height="250" rx="8" fill="var(--tissue)" stroke="var(--tissue-line)"/>
  <path data-r="desc" d="M72 106 V 300" stroke="var(--s1)" stroke-width="2.5" opacity="0"/>
  <line x1="56" y1="196" x2="64" y2="196" stroke="var(--axis)"/><line x1="56" y1="216" x2="64" y2="216" stroke="var(--axis)"/>
  <text x="50" y="210" text-anchor="end" class="small">T10–L2</text>
  <line x1="56" y1="292" x2="64" y2="292" stroke="var(--axis)"/><line x1="56" y1="318" x2="64" y2="318" stroke="var(--axis)"/>
  <text x="50" y="309" text-anchor="end" class="small">S2–S4</text>
  <!-- nerves -->
  <path data-r="nHypo" class="nerve" d="M80 206 C 180 206 250 238 ${NX - 14} ${NY - 4}"/>
  <text data-r="lHypo" x="150" y="198" class="nlabel">${L('hipogastrico')}</text>
  <path data-r="nPelv" class="nerve" d="M80 298 C 180 298 250 236 ${NX - 34} ${NY - 24}"/>
  <text data-r="lPelv" x="150" y="276" class="nlabel">${L('pelvico')}</text>
  <path data-r="nPud" class="nerve" d="M80 312 C 180 334 250 340 ${NX - 40} 334"/>
  <text data-r="lPud" x="150" y="346" class="nlabel">${L('pudendo')}</text>
  <!-- pelvis -->
  <path d="M514 64 C 532 150 534 262 508 404" stroke="var(--tissue2)" stroke-width="28" fill="none" stroke-linecap="round"/>
  <text x="534" y="76" class="small muted">${L('recto')}</text>
  <ellipse cx="282" cy="270" rx="14" ry="36" fill="var(--bone)" stroke="var(--bone-line)" stroke-width="1.5"/>
  <text x="282" y="322" text-anchor="middle" class="small muted">${L('pubis')}</text>
  <g data-r="bladder" style="transform: translate(${NX}px, ${NY}px) scale(.6)">
    <path data-r="bWall" d="${BLADDER}" fill="var(--urine)" stroke="var(--tissue-line)" stroke-width="3" vector-effect="non-scaling-stroke"/>
    <path data-r="bFib" d="M-70 -60 C -40 -80 40 -80 70 -60 M-80 -110 C -40 -135 40 -135 80 -110 M-60 -160 C -30 -175 30 -175 60 -160" fill="none" stroke="var(--tissue-line)" stroke-width="2" vector-effect="non-scaling-stroke" opacity="0"/>
  </g>
  <text data-r="vol" x="${NX}" y="${NY - 56}" text-anchor="middle" class="big"></text>
  <text data-r="lDet" x="${NX + 70}" y="150" class="small">${L('detrusor')}</text>
  <path data-r="neck" d="M${NX - 10} ${NY - 2} L${NX + 10} ${NY - 2} L${NX + 6} ${NY + 14} L${NX - 6} ${NY + 14} Z" fill="var(--tissue-line)"/>
  <text data-r="lNeck" x="${NX + 18}" y="${NY + 12}" class="small"></text>
  <path data-r="uOuter" d="M${NX} ${NY + 14} C ${NX} ${NY + 50} ${NX - 6} ${NY + 80} ${NX - 10} 372" stroke="var(--tissue)" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path data-r="uLumen" d="M${NX} ${NY + 14} C ${NX} ${NY + 50} ${NX - 6} ${NY + 80} ${NX - 10} 372" stroke="var(--surface)" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path data-r="floor" d="M${NX - 86} 336 C ${NX - 44} 324 ${NX + 46} 324 ${NX + 88} 336" stroke="var(--tissue2)" stroke-width="10" fill="none" stroke-linecap="round"/>
  <text data-r="lFloor" x="${NX + 92}" y="352" class="small">${L('suelo')}</text>
  <path data-r="stream" class="flow" d="M${NX - 10} 374 C ${NX - 12} 390 ${NX - 18} 404 ${NX - 26} 418" stroke="var(--urine-line)" stroke-width="0" fill="none" stroke-linecap="round"/>
  <g data-r="drops" opacity="0">
    <path d="M${NX - 22} 384 q-4 7 0 10 q4 -3 0 -10z M${NX - 2} 392 q-4 7 0 10 q4 -3 0 -10z M${NX - 14} 404 q-4 7 0 10 q4 -3 0 -10z" fill="var(--urine-line)"/>
    <text data-r="fugas" x="${NX + 14}" y="404" class="small is-hot"></text>
  </g>
  <text data-r="qv" x="${NX + 20}" y="390" class="val"></text>
  <!-- pressures -->
  <text data-r="phase" x="630" y="40" text-anchor="middle" class="ttl"></text>
  <text x="630" y="58" text-anchor="middle" class="small muted">cmH₂O</text>
  ${bar('bPabd', 558, 'Pabd')}
  <text x="604" y="300" text-anchor="middle" class="ttl">+</text>
  ${bar('bPdet', 614, 'Pdet')}
  <text x="660" y="300" text-anchor="middle" class="ttl">=</text>
  ${bar('bPves', 670, 'Pves')}
</svg>`;
}

export function drawSchematic(box, e, pt, tr) {
  const R = stage(box, `${e.key}|${tr('schem.aria')}`, () => build(e, tr));
  const g = pt.g;
  const voiding = g.flujo > 0.3 || pt.active.includes('contraccion') || pt.active.includes('contraccion_debil');
  const filling = !voiding && g.vol > 0 && g.qmax === 0;
  const loc = e.loc;
  // hot site of the disorder
  hot(R.cortex.querySelector('path'), loc === 'cortex'); hot(R.cortex.querySelector('text'), loc === 'cortex');
  hot(R.pons.querySelector('circle'), loc === 'pontino'); hot(R.pons.querySelector('text'), loc === 'pontino');
  show(R.ponsX, loc === 'pontino');
  hot(R.bWall, loc === 'detrusor'); hot(R.lDet, loc === 'detrusor');
  hot(R.uOuter, loc === 'uretra');
  hot(R.floor, loc === 'suelo' || loc === 'esfinter'); hot(R.lFloor, loc === 'suelo' || loc === 'esfinter');
  // nerves: sympathetic and somatic hold during filling, parasympathetic drives voiding
  const nerve = (p, l, on) => { p.classList.toggle('on', on); l.classList.toggle('on', on); };
  nerve(R.nHypo, R.lHypo, filling);
  nerve(R.nPelv, R.lPelv, voiding);
  nerve(R.nPud, R.lPud, !voiding);
  show(R.desc, voiding && loc !== 'pontino', 0.8);
  R.pons.querySelector('circle').setAttribute('fill', voiding ? 'var(--s1)' : 'var(--surface)');
  // bladder
  const s = clamp(0.32 + 0.68 * Math.sqrt(Math.max(0, g.vol) / 450), 0.3, 1.2);
  place(R.bladder, NX, NY, s, s * (voiding ? 0.94 : 1));
  set(R.bWall, { 'stroke-width': 2 + Math.min(9, g.pdet / 8) });
  show(R.bFib, voiding || g.pdet > 25, 0.8);
  txt(R.vol, `${Math.round(g.vol)} mL`);
  set(R.lDet, { x: NX + 96 * s + 8, y: NY - 120 * s });
  set(R.vol, { y: NY - 190 * s * 0.5 + 6 });
  // neck, urethra, floor and stream
  const open = voiding && g.flujo > 0.3;
  set(R.neck, { fill: open ? 'var(--urine)' : 'var(--tissue-line)' });
  txt(R.lNeck, `${tr('schem.esf_int')}: ${open ? tr('schem.abierto') : tr('schem.cerrado')}`);
  const narrow = loc === 'uretra' ? 2.5 : 5;
  set(R.uLumen, { stroke: open ? 'var(--urine)' : 'var(--surface)', 'stroke-width': open ? Math.max(narrow, Math.min(8, g.flujo / 3)) : narrow * 0.6 });
  set(R.floor, { 'stroke-width': 6 + 6 * Math.min(3, g.emg) });
  set(R.stream, { 'stroke-width': Math.min(10, g.flujo / 2.5) });
  txt(R.qv, g.flujo > 0.3 ? `Q ${g.flujo.toFixed(1)} mL/s` : '');
  show(R.drops, g.fugas > 0);
  txt(R.fugas, g.fugas > 0 ? `${tr('schem.fugas')}: ${Math.round(g.fugas)} mL` : '');
  // pressure bars
  const bar = (b, v, fill) => { const h = Math.min(150, Math.max(0, v)) * 1.6; set(b, { y: 330 - h, height: h, fill }); };
  bar(R.bPabd, g.pabd, 'var(--grid)'); bar(R.bPdet, g.pdet, 'var(--s1)'); bar(R.bPves, g.pves, 'var(--axis)');
  for (const [k, v] of [['bPabdV', g.pabd], ['bPdetV', g.pdet], ['bPvesV', g.pves]]) {
    txt(R[k], Math.round(v)); set(R[k], { y: 324 - Math.min(150, Math.max(0, v)) * 1.6 });
  }
  txt(R.phase, voiding ? tr('schem.vaciado') : tr('schem.llenado'));
}
