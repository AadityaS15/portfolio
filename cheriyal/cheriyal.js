// Everything on the cloth is one shape: the almond where two equal circles cross.
// Eye, petal, leaf, crown and lash are the same function with different numbers.
window.Cheriyal = (() => {
  const f = n => Math.round(n * 100) / 100, PI = Math.PI;
  const almond = (cx, cy, L, W, a = 0) => {
    const s = Math.max(W / 2, .01), r = f((L * L / 4 + s * s) / (2 * s));
    const dx = Math.cos(a) * L / 2, dy = Math.sin(a) * L / 2;
    const p = f(cx - dx) + ' ' + f(cy - dy), q = f(cx + dx) + ' ' + f(cy + dy);
    return `M${p}A${r} ${r} 0 0 1 ${q}A${r} ${r} 0 0 1 ${p}Z`;
  };
  const dot = (x, y, r) => `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
  const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => 1 - (1 - x) ** 3;

  // A recording: one entry per breath. beats = petals, loud = size.
  const voice = (seed, breaths) => { const r = rng(seed); return Array.from({ length: breaths }, () => ({ beats: 5 + Math.floor(r() * 9), loud: .62 + r() * .38 })); };

  const flower = (o, cx, cy, R, k, turn) => {
    if (R < 1) return;
    for (let i = 0; i < k; i++) {
      const a = turn + i / k * 2 * PI, w = Math.min(R * .5, 2 * PI * R * .66 / k * 1.02), b = a + PI / k;
      o.petals += almond(cx + Math.cos(a) * R * .66, cy + Math.sin(a) * R * .66, R * .68, w, a);
      o.inner += almond(cx + Math.cos(b) * R * .36, cy + Math.sin(b) * R * .36, R * .4, Math.min(R * .24, 2 * PI * R * .36 / k * .9), b);
    }
    o.heart += dot(cx, cy, R * .2); o.seed += dot(cx, cy, R * .08);
  };

  // The border. p from 0 to 1 is how much has been said. lit is the breath being played back.
  const border = (rec, w, h, p = 1, lit = -1) => {
    const o = { vine: '', leaves: '', petals: '', inner: '', heart: '', seed: '', dots: '' }, F = rec.length, st = w / F, A = h * .15, mid = h / 2, X = w * p, R0 = Math.min(st * .5, h * .37);
    const y = x => mid + A * Math.sin(PI * x / st);
    if (p > 0) for (let x = -4; x <= X + (p >= 1 ? 6 : 0); x += 4) o.vine += (o.vine ? 'L' : 'M') + f(x) + ' ' + f(y(x));
    // Leaves grow on the outside of each curve, on the side the flower leaves free
    for (let i = 0; i < F; i++) [.1, .3, .7, .9].forEach(t => {
      const x = (i + t) * st, g = p >= 1 ? 1 : ease(clamp((X - x) / (st * .3))); if (g <= 0) return;
      const out = i % 2 ? -1 : 1, a = out * PI / 2 + (t < .5 ? .75 : -.75) * out * (t === .1 || t === .9 ? 1.1 : .7), L = Math.min(h * .2, st * .4) * g;
      o.leaves += almond(x + Math.cos(a) * L * .54, y(x) + Math.sin(a) * L * .54, L, L * .42, a);
    });
    rec.forEach((b, i) => {
      const g = ease(clamp((p * F - i - .15) / .7)), up = i % 2 ? 1 : -1;
      flower(o, (i + .5) * st, mid + up * A * .55, R0 * b.loud * g * (lit === i ? 1.16 : 1), b.beats, -PI / 2 + (lit === i ? .22 : 0) + (1 - g) * .9);
    });
    for (let x = 6; x < (p > 0 ? X : w); x += 12) o.dots += dot(x, 5.5, 2) + dot(x, h - 5.5, 2);
    return o;
  };

  // The open eye, in the master's hand
  const eye = (cx, cy, L) => {
    const o = { rim: almond(cx, cy, L, L * .56), white: almond(cx, cy, L * .86, L * .43), iris: dot(cx, cy, L * .175), ring: dot(cx, cy, L * .125), pupil: dot(cx, cy, L * .075), lash: '', brow: almond(cx, cy - L * .42, L * .92, L * .1) };
    for (let i = 0; i < 13; i++) { const t = (i - 6) / 6, a = -PI / 2 + t * .85; o.lash += almond(cx + t * L * .43, cy - L * .33 + t * t * L * .2, L * .1, L * .032, a); }
    return o;
  };
  // Shut: one lid, with lashes hanging from it
  const shut = (cx, cy, L) => {
    const r = f(L * .62), o = { lid: `M${f(cx - L / 2)} ${f(cy)}A${r} ${r} 0 0 0 ${f(cx + L / 2)} ${f(cy)}`, lash: '', brow: almond(cx, cy - L * .3, L * .94, L * .11) }, d = Math.sqrt(r * r - L * L / 4);
    for (let i = 0; i < 15; i++) { const a = PI / 2 + (i - 7) / 7 * .82, k = L * (.17 - Math.abs(i - 7) * .006); o.lash += almond(cx + Math.cos(a) * (r + k * .62), cy - d + Math.sin(a) * (r + k * .62), k, k * .3, a); }
    return o;
  };
  // Kiran's attempt: the same almond, drawn by a hand that is still learning
  const sketch = (cx, cy, L, seed = 5) => {
    const r = rng(seed), W = L * .5, line = (up, over, j) => { let d = ''; for (let i = -over; i <= 40 + over; i++) { const t = i / 40, x = cx - L / 2 + L * t, b = 4 * t * (1 - t); d += (d ? 'L' : 'M') + f(x + (r() - .5) * j) + ' ' + f(cy + up * b * W / 2 * (1 + .1 * Math.sin(t * 9)) + (r() - .5) * j + t * 9 - 4); } return d; };
    let ring = ''; for (let i = 0; i <= 44; i++) { const a = i / 40 * 2 * PI - 1; ring += (ring ? 'L' : 'M') + f(cx + 9 + Math.cos(a) * L * .165 * (1 + .07 * Math.sin(3 * a))) + ' ' + f(cy + 3 + Math.sin(a) * L * .15 * (1 + .05 * Math.cos(2 * a)) + i * .14); }
    return { top: line(-1, 2, 2.2), low: line(1, 0, 2.6), ring, pupil: dot(cx + 14, cy + 6, L * .06), brow: line(-1, 0, 1.6).replace(/M|L/g, m => m) };
  };

  // People, from the same almond
  const crowd = list => {
    const o = { hair: '', crown: '', gem: '', face: '', white: '', pupil: '', red: '', ink: '' };
    list.forEach(({ x, y, s, k = 0, fan = 1.25, tache = 0 }) => {
      o.hair += dot(x, y - s * .06, s * .47);
      for (let i = 0; i < k; i++) { const a = -PI / 2 + (k > 1 ? (i / (k - 1) - .5) * 2 * fan : 0), R = s * .6; o.crown += almond(x + Math.cos(a) * R, y - s * .06 + Math.sin(a) * R, s * .36, s * .17, a); o.gem += dot(x + Math.cos(a) * R, y - s * .06 + Math.sin(a) * R, s * .035); }
      const rx = f(s * .36), ry = f(s * .43); o.face += `M${f(x - rx)} ${f(y)}a${rx} ${ry} 0 1 0 ${f(2 * rx)} 0a${rx} ${ry} 0 1 0 ${f(-2 * rx)} 0Z`;
      [-1, 1].forEach(d => { o.white += almond(x + d * s * .165, y - s * .03, s * .29, s * .145, d * -.1); o.pupil += dot(x + d * s * .165, y - s * .03, s * .052); o.ink += almond(x + d * s * .17, y - s * .155, s * .27, s * .04, d * .1); o.gem += dot(x + d * s * .39, y + s * .13, s * .06); });
      if (tache) [-1, 1].forEach(d => o.ink += almond(x + d * s * .085, y + s * .195, s * .17, s * .05, d * .22));
      o.ink += almond(x, y + s * .09, s * .16, s * .035, PI / 2); o.red += almond(x, y + s * .255, s * .19, s * .075) + almond(x, y - s * .25, s * .15, s * .055, PI / 2);
    });
    return o;
  };

  // The deer who learns with you. Ears, antlers, eyes and face are almonds too.
  const deer = (x, y, s, mood = 'open') => {
    const o = { antler: '', ear: '', inner: '', body: '', face: '', white: '', pupil: '', ink: '', spot: '', smile: '', red: '', fur: '' };
    const P = Math.PI;
    [-1, 1].forEach(d => {
      const ex = x + d * s * .4, ey = y - s * .2, a = d > 0 ? -.42 : P + .42;
      o.ear += almond(ex, ey, s * .5, s * .22, a); o.inner += almond(ex, ey, s * .32, s * .1, a);
      const bx = x + d * s * .17, by = y - s * .5;
      o.antler += almond(bx + d * s * .06, by - s * .12, s * .4, s * .075, -P / 2 + d * .32) + almond(bx + d * s * .2, by - s * .2, s * .27, s * .06, -P / 2 + d * 1.05) + almond(bx + d * s * .04, by - s * .28, s * .24, s * .055, -P / 2 - d * .35);
      const ox = x + d * s * .17, oy = y - s * .08;
      if (mood === 'happy') o.smile += `M${f(ox - s * .12)} ${f(oy + s * .03)}A${f(s * .13)} ${f(s * .13)} 0 0 1 ${f(ox + s * .12)} ${f(oy + s * .03)}`;
      else { o.white += almond(ox, oy, s * .3, s * .19, d * -.18); o.pupil += dot(ox + (mood === 'sad' ? 0 : s * .02), oy + (mood === 'sad' ? s * .03 : 0), s * .066); }
      o.ink += almond(ox, oy - s * .16, s * .24, s * .045, mood === 'sad' ? d * .55 : d * .07);
      o.spot += dot(x + d * s * .1, y - s * .34, s * .03) + dot(x + d * s * .24, y + s * .13, s * .026); o.fur += dot(x + d * s * .16, y + s * .82, s * .045) + dot(x + d * s * .33, y + s * .97, s * .04) + dot(x + d * s * .06, y + s * 1, s * .04);
    });
    const w = s * .34, h = s * .56;
    o.face = `M${f(x - w)} ${f(y - s * .22)}C${f(x - w)} ${f(y - h * 1.15)} ${f(x + w)} ${f(y - h * 1.15)} ${f(x + w)} ${f(y - s * .22)}C${f(x + w)} ${f(y + s * .16)} ${f(x + s * .17)} ${f(y + s * .5)} ${f(x)} ${f(y + s * .5)}C${f(x - s * .17)} ${f(y + s * .5)} ${f(x - w)} ${f(y + s * .16)} ${f(x - w)} ${f(y - s * .22)}Z`;
    o.body = `M${f(x - s * .2)} ${f(y + s * .2)}C${f(x - s * .2)} ${f(y + s * .6)} ${f(x - s * .56)} ${f(y + s * .7)} ${f(x - s * .56)} ${f(y + s * 1.2)}H${f(x + s * .56)}C${f(x + s * .56)} ${f(y + s * .7)} ${f(x + s * .2)} ${f(y + s * .6)} ${f(x + s * .2)} ${f(y + s * .2)}Z`;
    o.spot += dot(x, y - s * .26, s * .03);
    o.ink += almond(x, y + s * .36, s * .19, s * .1);
    o.smile += mood === 'sad' ? `M${f(x - s * .06)} ${f(y + s * .46)}Q${f(x)} ${f(y + s * .42)} ${f(x + s * .06)} ${f(y + s * .46)}` : '';
    for (let i = 0; i < 7; i++) { const t = (i - 3) / 3; o.red += almond(x + t * s * .27, y + s * (.66 - t * t * .09), s * .15, s * .1, P / 2 + t * -.5); }
    return o;
  };

  // The roller at each end of the cloth
  const rod = (w, h) => { const o = { a: '', b: '' }; for (let i = -1; i * 26 < w + 26; i++) { o.a += almond(i * 26 + 13, h / 2, 24, 11); o.b += dot(i * 26 + 13, h / 2, 2.2) + dot(i * 26, h / 2, 2.2); } return o; };

  const ink = { red: '#C3190F', black: '#120A07', shell: '#FFF4DC', turmeric: '#F6B40E', indigo: '#1D2B7D', leaf: '#1E6B3C', skin: '#E59B3F' };
  // The ground of a border says who may hear it
  const ground = {
    none: { bg: ink.black, vine: ink.shell, leaf: ink.leaf, petal: ink.turmeric, inner: ink.red, heart: ink.shell, seed: ink.black, dot: ink.shell, line: ink.black },
    one: { bg: ink.shell, vine: ink.black, leaf: ink.leaf, petal: ink.red, inner: ink.turmeric, heart: ink.black, seed: ink.shell, dot: ink.red, line: ink.black },
    home: { bg: ink.indigo, vine: ink.shell, leaf: ink.turmeric, petal: ink.shell, inner: ink.red, heart: ink.turmeric, seed: ink.black, dot: ink.shell, line: ink.black },
    all: { bg: ink.turmeric, vine: ink.black, leaf: ink.leaf, petal: ink.red, inner: ink.shell, heart: ink.indigo, seed: ink.shell, dot: ink.black, line: ink.black }
  };
  return { almond, dot, voice, flower, border, eye, shut, sketch, crowd, deer, rod, ink, ground, clamp };
})();
