// Ank: numerals built like a window frame. Every piece is a straight length of section,
// and both of its ends are cut at 90 or 45 degrees. Nothing is bent and nothing is curved.
window.Ank = (() => {
  // A glyph is drawn on a grid two squares wide and three tall. Each piece runs from one point to another.
  // Ends: S square, running past the point to the outer edge · M mitred into a neighbour going that way (U D L R)
  //       h+ h- v+ v- cut flat against a level or upright face, half a width to that side · p+ p- against a diagonal
  const m = d => 'M' + d;
  const box = (x0, y0, x1, y1) => [[x0, y0, x1, y0, m('D'), m('D')], [x1, y0, x1, y1, m('L'), m('L')], [x1, y1, x0, y1, m('U'), m('U')], [x0, y1, x0, y0, m('R'), m('R')]];
  const G = {
    en: {
      0: { w: 2, p: box(0, 0, 2, 3) },
      1: { w: 1, p: [[1, 0, 1, 3, 'S', 'S'], [.05, .95, 1, 0, 'h+', 'v-']] },
      2: { w: 2, p: [[0, 0, 2, 0, 'S', m('D')], [2, 0, 2, 1.5, m('L'), m('L')], [2, 1.5, 0, 1.5, m('U'), m('D')], [0, 1.5, 0, 3, m('R'), m('R')], [0, 3, 2, 3, m('U'), 'S']] },
      3: { w: 2, p: [[0, 0, 2, 0, 'S', m('D')], [2, 0, 2, 3, m('L'), m('L')], [2, 3, 0, 3, m('U'), 'S'], [.45, 1.5, 2, 1.5, 'S', 'v-']] },
      4: { w: 2, p: [[0, 0, 0, 1.75, 'S', m('R')], [0, 1.75, 2, 1.75, m('U'), 'v-'], [2, 0, 2, 3, 'S', 'S']] },
      5: { w: 2, p: [[2, 0, 0, 0, 'S', m('D')], [0, 0, 0, 1.5, m('R'), m('R')], [0, 1.5, 2, 1.5, m('U'), m('D')], [2, 1.5, 2, 3, m('L'), m('L')], [2, 3, 0, 3, m('U'), 'S']] },
      6: { w: 2, p: [[2, 0, 0, 0, 'S', m('D')], [0, 0, 0, 3, m('R'), m('R')], [0, 3, 2, 3, m('U'), m('U')], [2, 3, 2, 1.5, m('L'), m('L')], [2, 1.5, 0, 1.5, m('D'), 'v+']] },
      7: { w: 2, p: [[0, 0, 2, 0, 'S', m('D')], [2, 0, 2, 3, m('L'), 'S']] },
      8: { w: 2, p: [...box(0, 0, 2, 3), [0, 1.5, 2, 1.5, 'v+', 'v-']] },
      9: { w: 2, p: [[2, 1.5, 0, 1.5, 'v-', m('U')], [0, 1.5, 0, 0, m('R'), m('R')], [0, 0, 2, 0, m('D'), m('D')], [2, 0, 2, 3, m('L'), m('L')], [2, 3, 0, 3, m('U'), 'S']] },
      A: { w: 2, p: [[0, 3, 0, 0, 'S', m('R')], [0, 0, 2, 0, m('D'), m('D')], [2, 0, 2, 3, m('L'), 'S'], [0, 1.6, 2, 1.6, 'v+', 'v-']] },
      C: { w: 2, p: [[2, 0, 0, 0, 'S', m('D')], [0, 0, 0, 3, m('R'), m('R')], [0, 3, 2, 3, m('U'), 'S']] },
      '/': { w: 1.5, p: [[0, 2.25, 1.5, .75, 'h+', 'h-']] },
      '-': { w: 1, p: [[0, 1.5, 1, 1.5, 'S', 'S']] }
    },
    hi: {
      0: { w: 2, p: box(0, .5, 2, 2.5) },
      1: { w: 2, p: [[2, 0, 2, 3, m('L'), 'S'], [0, 0, 2, 0, m('D'), m('D')], [0, 1.6, 0, 0, m('R'), m('R')], [2, 1.6, 0, 1.6, 'v-', m('U')]] },
      2: { w: 2, p: [[0, 0, 2, 0, 'S', m('D')], [2, 0, 2, 1.5, m('L'), m('L')], [2, 1.5, 0, 1.5, m('U'), 'S'], [.5, 1.5, 2, 3, 'h+', 'h+']] },
      3: { w: 2, p: [[0, 0, 2, 0, 'S', m('D')], [2, 0, 2, 2, m('L'), m('L')], [2, 2, 0, 2, m('U'), 'S'], [.5, 1, 2, 1, 'S', 'v-'], [.75, 2, 1.75, 3, 'h+', 'h+']] },
      4: { w: 2, p: [[0, 0, 2, 2, 'h-', m('dl')], [2, 0, 1, 1, 'h-', 'p'], [1, 1, 0, 2, 'p', m('dr')], [0, 2, 1, 3, m('ur'), m('ur')], [1, 3, 2, 2, m('ul'), m('ul')]] },
      5: { w: 2, p: [[0, 0, 0, 1.5, 'S', m('R')], [0, 1.5, 2, 1.5, m('U'), 'v-'], [2, .35, 2, 3, 'S', m('L')], [2, 3, .3, 3, m('U'), 'S']] },
      6: { w: 2.15, p: [[2, 0, 0, 0, 'S', m('D')], [0, 0, 0, 2.35, m('R'), m('R')], [0, 2.35, 2, 2.35, m('U'), 'v-'], [0, 1.15, 1.55, 1.15, 'v+', 'S'], [2, 1.75, 2, 3, 'S', 'S']] },
      7: { w: 2.6, p: [[0, 0, 0, 3, 'S', m('R')], [0, 3, 2.6, 3, m('U'), m('U')], [2.6, 3, 2.6, .5, m('L'), m('L')], [2.6, .5, 1.1, .5, m('D'), m('D')], [1.1, .5, 1.1, 1.85, m('R'), m('R')], [1.1, 1.85, 2.6, 1.85, m('U'), 'v-']] },
      8: { w: 2, p: [[2, 0, 0, 2, 'h-', 'v-'], [0, 2, 0, 3, 'q', m('R')], [0, 3, 2, 3, m('U'), 'S']] },
      9: { w: 2, p: [...box(0, 0, 2, 1.5), [.5, 1.5, 2, 3, 'h+', 'h+']] },
      '/': { w: 1.5, p: [[0, 2.25, 1.5, .75, 'h+', 'h-']] },
      '-': { w: 1, p: [[0, 1.5, 1, 1.5, 'S', 'S']] }
    }
  };
  G.hi.A = G.en.A; G.hi.C = G.en.C;
  // Ways of drawing a numeral that were tried and dropped
  const DROPPED = {
    'four-box': { w: 2, p: [[0, 0, 0, .85, 'S', m('R')], [2, 0, 2, .85, 'S', m('L')], [0, .85, 2, .85, m('U'), m('U')], [0, 1.15, 2, 1.15, m('D'), m('D')], [0, 1.15, 0, 3, m('R'), m('R')], [2, 1.15, 2, 3, m('L'), m('L')], [0, 3, 2, 3, m('U'), m('U')]] },
    'one-bare': { w: 0, p: [[0, 0, 0, 3, 'S', 'S']] },
    'two-square': { w: 2, p: [[0, 0, 2, 0, 'S', m('D')], [2, 0, 2, 1.5, m('L'), m('L')], [2, 1.5, 1, 1.5, m('U'), m('D')], [1, 1.5, 1, 3, m('R'), 'S']] },
    'eight-step': { w: 2, p: [[2, 0, 2, 1, 'S', m('L')], [2, 1, 0, 1, m('U'), m('D')], [0, 1, 0, 3, m('R'), m('R')], [0, 3, 2, 3, m('U'), 'S']] }
  };
  const DIR = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0], ul: [-1, -1], ur: [1, -1], dl: [-1, 1], dr: [1, 1] };
  const unit = ([x, y]) => { const l = Math.hypot(x, y); return [x / l, y / l]; };
  const meet = (p, u, q, v) => { const k = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]); return [p[0] + u[0] * k, p[1] + u[1] * k]; };

  // One piece in millimetres: its outline, its length along the longer edge, and the angle of each cut
  const piece = ([x1, y1, x2, y2, e1, e2], a, hw) => {
    const P = [x1 * a, y1 * a], Q = [x2 * a, y2 * a], u = unit([Q[0] - P[0], Q[1] - P[1]]), n = [-u[1], u[0]];
    const cut = (at, e, out) => { // out points away from the piece, along its length
      if (e === 'S') return [[at[0] + out[0] * hw, at[1] + out[1] * hw], n];
      if (e[0] === 'h') return [[at[0], at[1] + (e[1] === '+' ? hw : -hw)], [1, 0]];
      if (e[0] === 'v') return [[at[0] + (e[1] === '+' ? hw : -hw), at[1]], [0, 1]];
      if (e === 'p') return [[at[0] - out[0] * hw, at[1] - out[1] * hw], n]; // square, against a diagonal it meets head-on
      if (e === 'q') return [[at[0] + hw * Math.SQRT1_2, at[1] + hw * Math.SQRT1_2], [1, -1]]; // under a diagonal's lower face
      const v = unit(DIR[e.slice(1)]); return [at, [out[0] - v[0], out[1] - v[1]]];
    };
    const A = cut(P, e1, [-u[0], -u[1]]), B = cut(Q, e2, u), side = s => [P[0] + n[0] * hw * s, P[1] + n[1] * hw * s];
    const c = [meet(side(-1), u, ...A), meet(side(-1), u, ...B), meet(side(1), u, ...B), meet(side(1), u, ...A)];
    const len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), ang = v => { const t = Math.abs(u[0] * v[0] + u[1] * v[1]) / Math.hypot(...v); return Math.round(Math.acos(Math.min(1, t)) * 180 / Math.PI); };
    return { c, u, n, mid: [(c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2], from: P, mm: Math.round(Math.max(len(c[0], c[1]), len(c[3], c[2]))), a1: ang(A[1]), a2: ang(B[1]) };
  };
  const glyph = (def, h, w) => { const a = (h - w) / 3; return { pieces: def.p.map(p => piece(p, a, w / 2)), width: def.w * a + w, left: w / 2, top: w / 2 }; };

  // Two hand-made colours each: the face, and the same metal turned away from the light
  const FINISH = {
    charcoal: ['Charcoal', '#4a4e50', '#2b2e30'], champagne: ['Champagne', '#dcc08a', '#b6945a'], bronze: ['Bronze', '#805640', '#563524'],
    white: ['White', '#fbfaf5', '#d6d3c8'], wood: ['Wood look', '#c08a55', '#935f31'], mill: ['Plain aluminium', '#e3e7e9', '#a8b0b5']
  };
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  let id = 0;
  // Draws pieces as lengths of section: a stepped face, lit from the top left
  const draw = (pieces, w, finish, move = () => [0, 0]) => pieces.map((p, i) => {
    const [, lit, dim] = FINISH[finish], k = 'an' + (id++), f = v => v.toFixed(2), facing = (1 - (p.n[0] * .6 + p.n[1] * .8) * (p.n[1] > 0 || (p.n[1] === 0 && p.n[0] > 0) ? 1 : -1)) / 2;
    const s = p.n[1] > .01 || (Math.abs(p.n[1]) < .01 && p.n[0] > 0) ? 1 : -1, g0 = [p.from[0] - p.n[0] * s * w / 2, p.from[1] - p.n[1] * s * w / 2], g1 = [p.from[0] + p.n[0] * s * w / 2, p.from[1] + p.n[1] * s * w / 2], base = mix(lit, dim, Math.abs(p.u[0]) > .9 ? .12 : Math.abs(p.u[1]) > .9 ? .42 : .28);
    const [mx, my] = move(p, i), hi = mix(base, '#ffffff', .28), lo = mix(base, '#000000', .26);
    return `<g data-p="${f(p.mid[0])},${f(p.mid[1])}" transform="translate(${f(mx)} ${f(my)})"><linearGradient id="${k}" gradientUnits="userSpaceOnUse" x1="${f(g0[0])}" y1="${f(g0[1])}" x2="${f(g1[0])}" y2="${f(g1[1])}"><stop offset="0" stop-color="${hi}"/><stop offset=".1" stop-color="${hi}"/><stop offset=".13" stop-color="${base}"/><stop offset=".42" stop-color="${base}"/><stop offset=".45" stop-color="${lo}"/><stop offset=".53" stop-color="${mix(base, lo, .35)}"/><stop offset=".56" stop-color="${hi}"/><stop offset=".6" stop-color="${base}"/><stop offset=".9" stop-color="${base}"/><stop offset=".93" stop-color="${lo}"/><stop offset="1" stop-color="${lo}"/></linearGradient><path d="M${p.c.map(q => f(q[0]) + ' ' + f(q[1])).join('L')}Z" fill="url(#${k})" stroke="${mix(dim, '#000000', .45)}" stroke-width="${f(w * .028)}" stroke-linejoin="round"/></g>`;
  }).join('');

  // Lays out a whole number. Returns everything in millimetres.
  const set = (text, script, h, w) => {
    let x = 0; const gap = w * .9, out = [];
    for (const ch of text.toUpperCase()) { const def = G[script][ch]; if (!def) continue; const g = glyph(def, h, w); out.push({ ch, x, ...g }); x += g.width + gap; }
    return { glyphs: out, width: Math.max(0, x - gap), height: h };
  };
  const svg = (word, w, finish, { move, shadow = true } = {}) => word.glyphs.map(g => `<g transform="translate(${g.x + g.left} ${g.top})">${shadow ? `<g transform="translate(${w * .42} ${w * .5})" fill="#000" opacity=".26">${g.pieces.map(p => `<path d="M${p.c.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L')}Z"/>`).join('')}</g>` : ''}${draw(g.pieces, w, finish, move && ((p, i) => move(p, i, g)))}</g>`).join('');
  const HINDI = '०१२३४५६७८९';
  return { G, DROPPED, FINISH, piece, glyph, draw, set, svg, show: (s, script) => script === 'hi' ? [...s].map(c => HINDI[+c] && c !== ' ' && /\d/.test(c) ? HINDI[+c] : c).join('') : s };
})();
