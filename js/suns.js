// Three suns that tell the time in Delhi: a wheel for the hour, horses for the day, a lotus for daylight. Everything is counted, nothing is traced.
window.Suns = (() => {
  const INK = '#151412', CREAM = '#F4F2EB', RED = '#A3452E', GRN = '#5C7A62', BLU = '#2C4680', GLD = '#BC8D43', TAU = Math.PI * 2, f = n => Math.round(n * 100) / 100;
  const pt = (r, a) => f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r), P = (d, fill, x = '') => `<path d="${d}" fill="${fill}"${x}/>`, O = (r, w, c = INK, x = '') => `<circle r="${r}" fill="none" stroke="${c}" stroke-width="${w}"${x}/>`, D = (r, c) => `<circle r="${r}" fill="${c}"/>`;
  const around = (n, fn, off = 0) => Array.from({ length: n }, (_, i) => fn((i + off) / n * TAU - Math.PI / 2, i)).join('');
  const dot = (x, y, b) => `M${f(x - b)} ${f(y)}a${b} ${b} 0 1 0 ${f(2 * b)} 0a${b} ${b} 0 1 0 ${f(-2 * b)} 0Z`, beads = (n, r, b, off = 0) => around(n, a => dot(Math.cos(a) * r, Math.sin(a) * r, b), off);
  const leaf = (a, r0, r1, h, tip = .72) => { const m = r0 + (r1 - r0) * .5, k = r0 + (r1 - r0) * tip; return `M${pt(r0, a)}C${pt(r0 + (m - r0) * .3, a - h * 1.05)} ${pt(m, a - h * 1.25)} ${pt(k, a - h * .62)}Q${pt(r1 - (r1 - k) * .45, a - h * .2)} ${pt(r1, a)}Q${pt(r1 - (r1 - k) * .45, a + h * .2)} ${pt(k, a + h * .62)}C${pt(m, a + h * 1.25)} ${pt(r0 + (m - r0) * .3, a + h * 1.05)} ${pt(r0, a)}Z`; };
  const petals = (n, r0, r1, w, off = 0, tip) => around(n, a => leaf(a, r0, r1, w * TAU / n, tip), off);
  const ring = (n, r, R, off = 0) => around(n, a => { const q = (x, y) => pt(r + y, a + x / r); let d = ''; for (const s of [1, -1]) { d += `M${q(s * R / 2 - R, 0)}`; for (let i = 1; i <= 10; i++) { const t = Math.PI - i / 10 * Math.PI; d += `L${q(s * R / 2 + Math.cos(t) * R, s * Math.sin(t) * R)}`; } d += 'Z'; } return d; }, off);
  const wrap = (s, size, b = 110) => `<svg viewBox="${-b} ${-b} ${2 * b} ${2 * b}" width="${size}" height="${size}" aria-hidden="true">${s}</svg>`;

  // The Konark wheel. Eight wide spokes are three hours each, the thin ones halve them, and thirty beads between a thin and a wide one are three minutes each.
  // Midnight is at the top and it runs anticlockwise, the way the temple's wheel is read.
  const konark = (h, { ink = INK, ground = CREAM, now = RED, size = 520 } = {}) => {
    const A = t => -Math.PI / 2 - t / 24 * TAU, at = Math.floor(h * 20 + 1e-6), a0 = A(at / 20); let past = '', next = '';
    for (let i = 0; i < 480; i++) { const a = A(i / 20), d = dot(Math.cos(a) * 99, Math.sin(a) * 99, i % 30 ? .44 : .9); if (i <= at) past += d; else next += d; }
    const wide = around(8, a => { const n = a + Math.PI / 2, x = (r, w) => f(Math.cos(a) * r + Math.cos(n) * w) + ' ' + f(Math.sin(a) * r + Math.sin(n) * w); return `M${x(20, 2.3)}C${x(30, 2.3)} ${x(36, 8)} ${x(50, 8)}C${x(64, 8)} ${x(70, 2.6)} ${x(81, 3.6)}L${x(81, -3.6)}C${x(70, -2.6)} ${x(64, -8)} ${x(50, -8)}C${x(36, -8)} ${x(30, -2.3)} ${x(20, -2.3)}Z`; });
    const medal = around(8, a => { const X = Math.cos(a) * 50, Y = Math.sin(a) * 50; return `<g transform="translate(${f(X)} ${f(Y)})">${D(6.3, ground)}${O(5.5, .35, ink)}${P(petals(8, .9, 4.9, .44), ink)}${D(1.5, ground)}${D(.8, ink)}</g>`; });
    const inset = around(8, a => { const n = a + Math.PI / 2, x = (r, w) => f(Math.cos(a) * r + Math.cos(n) * w) + ' ' + f(Math.sin(a) * r + Math.sin(n) * w); return `M${x(25, 0)}L${x(33, 1.5)}L${x(41, 0)}L${x(33, -1.5)}ZM${x(59, 0)}L${x(67, 1.3)}L${x(77, 0)}L${x(67, -1.3)}Z`; });
    const thin = around(8, a => Array.from({ length: 15 }, (_, k) => { const r = 22.5 + k * 4; return dot(Math.cos(a) * r, Math.sin(a) * r, k === 7 ? 2.1 : .95); }).join(''), .5);
    const w = .034, shadow = `M${pt(4.5, a0 - 1.1)}L${pt(95, a0 - w * .3)}L${pt(95, a0 + w * .3)}L${pt(4.5, a0 + 1.1)}Z`;
    return wrap(D(106, ground) + O(104.5, 1.2, ink) + P(next, ink, ' opacity=".34"') + P(past, ink) + O(94, .8, ink) + P(ring(32, 88.4, 3.5), ink) + P(beads(32, 92.1, .5, .5) + beads(32, 84.7, .5, .5), ink) + O(82.4, 1.5, ink) + P(wide, ink) + P(inset, ground) + medal + P(thin, ink) +
      P(shadow, now, ' opacity=".92"') + D(19.6, ground) + O(19.6, 1, ink) + P(beads(24, 17.6, .6), ink) + O(15.7, .4, ink) + P(petals(16, 6.4, 15, .47), ink) + P(petals(16, 8, 12.8, .22), ground) + D(6.2, ground) + O(6.2, .8, ink) + D(3.4, now) + P(dot(Math.cos(a0) * 99, Math.sin(a0) * 99, 2.1), now), size);
  };

  // Seven horses pull the sun, and there are seven days. Today's is the one in colour. Sunday is Ravivar, the sun's own day, so it leads.
  const DAYS = ['Ravivar', 'Somvar', 'Mangalvar', 'Budhvar', 'Guruvar', 'Shukravar', 'Shanivar'];
  const horses = (day, { ink = CREAM, ground = INK, now = '#D9653F', width = 760, names = 0 } = {}) => {
    const body = 'M0 100C1 84 2 68 8 55C14 40 24 27 36 19L39.5 6.5L45 17.5C52 22 57.5 31 61.5 41.5C64.5 45 67.5 48.5 66.8 53C66 57.5 61.5 59 57.5 57.5C52.5 54.5 48 53.5 43.5 53.6C40.5 58 39.5 63 41.5 69C45 79 44 91 38 100Z';
    const mane = Array.from({ length: 8 }, (_, i) => { const t = i / 7, x = 33 - 27.5 * t ** .8, y = 20 + 41 * t ** 1.15; return [x, y]; });
    const one = (i, c, line) => `<g transform="translate(${i * 48} 0)"><path d="${body}" fill="${c}" stroke="${ground}" stroke-width="3.4" stroke-linejoin="round" paint-order="stroke"/>` +
      mane.map(([x, y], k) => `<path d="M-5.2 0A5.2 5.2 0 0 1 5.2 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${-47 - k * 3.5})" fill="${c}" stroke="${line}" stroke-width=".9"/>`).join('') +
      `<path d="M44.6 30.4c2-2.2 5-2 6.6.3c-2 1.9-4.800 1.700-6.600-.3Z" fill="${line}"/><path d="M54.6 30.5L44 53.400M36.500 21.500C36 34 38 45 43.300 53.500M50.500 40.500L40 36.500" fill="none" stroke="${line}" stroke-width="1.5"/>` +
      Array.from({ length: 9 }, (_, k) => { const t = k / 8; return `<circle cx="${f(6.5 + 36 * t)}" cy="${f(73 + 9 * Math.sin(t * Math.PI))}" r="1.55" fill="${line}"/>`; }).join('') + `<path d="M5 69.500C16 81 31 81 41.500 69.500M4 78.500C16 91 32 91 44 78.500" fill="none" stroke="${line}" stroke-width="1"/><path d="${petals(8, 1, 4.600, .44)}" transform="translate(23.500 89.500)" fill="${line}"/><path d="M62.300 51.200a1 1 0 1 0 .01 0Z" fill="${line}"/></g>`;
    // the wheel they pull, on the same line
    const wheel = `<g transform="translate(-62 66) scale(.34)"><g class="roll-on">${D(100, ink)}${O(88, 3, ground)}${P(around(8, a => leaf(a, 18, 84, .2, .5)), ground)}${P(beads(40, 94, 1.9), ground)}${D(20, ground)}${P(petals(8, 3, 17, .44), ink)}</g></g>`;
    const order = [0, 1, 2, 3, 4, 5, 6];   // Sunday is in front, and each nose crosses the neck ahead of it
    return `<svg viewBox="-98 4 456 ${names ? 122 : 96}" width="${width}" aria-hidden="true">${wheel}<path d="M-28 62C0 60 20 66 300 66" fill="none" stroke="${ink}" stroke-width="1.6"/>${order.map(d => one(6 - d, d === day ? now : ink, ground)).join('')}${names ? `<path d="M-98 100h456v3.4h-456z" fill="${ink}"/>` + DAYS.map((d, i) => `<text x="${(6 - i) * 48 + 20}" y="118" text-anchor="middle" font-family="Archivo,sans-serif" font-size="12" font-weight="${i === day ? 850 : 500}" fill="${i === day ? now : ink}">${d.replace('var', '')}</text>`).join('') : ''}</svg>`;
  };

  // The lotus from the stone railings round the early stupas, cut and slid like the mark. It opens as the sun comes up in Delhi and shuts after it goes down.
  let uid = 0; const lotus = (o, { ink = INK, ground = '#E3B7B0', size = 520, a = '#8E2F3C', b = '#F7E9DC', c = '#C9566B', line = 0 } = {}) => {
    uid++; const half = up => { const s = up ? 1 : -1, shut = 1 - o, H = Math.PI / 2;
      // petals lie on each other from the outside in; when it shuts they get broader against each other and the outer ones get shorter, so it makes a bud
      const fan = (n, r0, r1, w, spread, col, line) => Array.from({ length: n }, (_, i) => i / (n - 1) * 2 - 1).sort((x, y) => Math.abs(y) - Math.abs(x)).map(t => { const an = -H + t * spread, R = r1 * (1 - shut * .42 * Math.abs(t) ** 1.6), h = w * (1 + shut * .55); return `<path d="${leaf(an, r0, R, h, .8)}" fill="${col}" stroke="${line}" stroke-width="1" stroke-linejoin="round"/><path d="${leaf(an, r0 + (R - r0) * .2, r0 + (R - r0) * .86, h * .55, .8)}" fill="none" stroke="${line}" stroke-width=".55"/><path d="M${pt(r0 + (R - r0) * .3, an)}L${pt(r0 + (R - r0) * .74, an)}" stroke="${line}" stroke-width=".7" stroke-linecap="round"/>`; }).join('');
      const k = .2 + .8 * o;
      return `<g transform="translate(${s * 50} ${-s * (line / 2 || 1.6)}) scale(1 ${s})"><clipPath id="lo${uid}-${up}"><path d="M-120 -130H120V0H-120Z"/></clipPath><g clip-path="url(#lo${uid}-${up})">${fan(11, 10, 100, .165, H * k, b, a)}${fan(10, 10, 84 + 8 * shut, .178, H * .9 * k, c, b)}${fan(9, 10, 66 + 20 * shut, .21, H * k, b, a)}${fan(6, 8, 45 + 30 * shut, .29, H * .83 * k, c, b)}<path d="${Mark.dome(0, 18)}" fill="${a}"/><path d="${Mark.dome(0, 15.2)}" fill="none" stroke="${b}" stroke-width=".7"/>${[[0, -3.6], [-5.200, -3.6], [5.200, -3.6], [-2.700, -8.200], [2.700, -8.200], [-10.300, -3.400], [10.300, -3.400], [-7.700, -8], [7.700, -8], [0, -12.300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="${b}"/>`).join('')}</g></g>`; };
    return `<svg viewBox="-158 -106 316 212" width="${size}" style="max-width:100%;height:auto" aria-hidden="true">${half(1)}${half(0)}${line ? '' : `<path d="M-158 -1.6h316v3.2h-316z" fill="${ink}"/>`}</svg>`;
  };

  return { konark, horses, DAYS, lotus };
})();
