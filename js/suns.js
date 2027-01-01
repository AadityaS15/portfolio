// Suns that tell the time in Delhi: a wheel for the hour, horses for the day, a lotus for daylight, a petal for the month, a bowl for the ghati, and the moon. Everything is counted, nothing is traced.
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

  // The twelve Adityas, one for each month. This is the sun in the opening. The petal for the month we're in is lit.
  const ADITYA = [['Chaitra', 'Dhata'], ['Vaishakha', 'Aryama'], ['Jyeshtha', 'Mitra'], ['Ashadha', 'Varuna'], ['Shravana', 'Indra'], ['Bhadrapada', 'Vivasvan'], ['Ashvina', 'Tvashta'], ['Kartika', 'Vishnu'], ['Margashirsha', 'Amshu'], ['Pausha', 'Bhaga'], ['Magha', 'Pusha'], ['Phalguna', 'Parjanya']];
  // the solar month from where the sun stands against the stars
  const month = d => { const n = d / 864e5 + 2440587.5 - 2451545, r = Math.PI / 180, g = (357.528 + .9856003 * n) * r, L = 280.46 + .9856474 * n + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g), s = ((L - 24.2 - n / 365.25 * .01396) % 360 + 360) % 360; return (Math.floor(s / 30) + 1) % 12; };
  const twelve = (m, { size = 520, lit = '#E8A33A' } = {}) => { const a = (m / 12) * TAU - Math.PI / 2, h = TAU / 12; return wrap(Mark.sunSvg({ ...Mark.PLAIN, now: 0, nowIn: 0 }) + P(leaf(a, 21, 46.6, .46 * h, .78), lit) + P(leaf(a, 24, 43.4, .36 * h, .78), INK) + P(leaf(a, 27, 40.4, .22 * h, .78), lit), size, 101); };

  // Five suns, for the page that isn't there. Four ended before this one. Twenty cells for the twenty day signs, with today's lit, and dots for its number.
  const SIGN = ['Cipactli, crocodile', 'Ehecatl, wind', 'Calli, house', 'Cuetzpalin, lizard', 'Coatl, snake', 'Miquiztli, death', 'Mazatl, deer', 'Tochtli, rabbit', 'Atl, water', 'Itzcuintli, dog', 'Ozomahtli, monkey', 'Malinalli, grass', 'Acatl, reed', 'Ocelotl, jaguar', 'Cuauhtli, eagle', 'Cozcacuauhtli, vulture', 'Ollin, movement', 'Tecpatl, flint', 'Quiahuitl, rain', 'Xochitl, flower'];
  const count = d => { const n = Math.floor((+d + 198e5) / 864e5) + 2440588 - 584283; return { sign: ((n - 1) % 20 + 20) % 20, number: ((n + 3) % 13 + 13) % 13 + 1 }; };
  const five = ({ sign, number }, { ink = '#F2D9B8', ground = '#14302F', now = '#E4572E', two = '#3F9C93', size = 520 } = {}) => {
    const cell = (i, r0, r1, n, g = .0) => { const h = TAU / n / 2 - g, a = (i + .5) / n * TAU - Math.PI / 2; return `M${pt(r0, a - h)}A${r0} ${r0} 0 0 1 ${pt(r0, a + h)}L${pt(r1, a + h)}A${r1} ${r1} 0 0 0 ${pt(r1, a - h)}Z`; };
    const at = (r, a, s) => `<g transform="translate(${pt(r, a)}) rotate(${f(a * 180 / Math.PI + 90)})">${s}</g>`;
    // twenty small signs of my own, all from squares, steps and dots. They stand for the cells and aren't copies of the carved glyphs.
    const G = ['M-4 3h8v-2h-2v-2h-2v-2h-2v2h-2z', 'M-3.500 -3h7v1.800h-5v1.200h5v4h-7v-1.800h5v-1.200h-5z', 'M-4 3v-3l4 -3.500l4 3.500v3h-2.500v-2.500h-3v2.500z', 'M-4 2h3v-4h2v4h3v1.800h-8z', 'M-4 -3h3v4h2v-4h3v1.700h-1.300v4h-5.400v-4h-1.300z'];
    const cells = Array.from({ length: 20 }, (_, i) => { const on = i === sign, a = (i + .5) / 20 * TAU - Math.PI / 2; return P(cell(i, 46.500, 61, 20, .012), on ? now : i % 2 ? two : ink, i % 2 || on ? '' : '') + at(53.800, a, `<path d="${G[i % 5]}" transform="scale(${i % 10 < 5 ? 1 : -1} 1)" fill="${ground}"/>`); }).join('');
    const quin = Array.from({ length: 40 }, (_, i) => { const a = (i + .5) / 40 * TAU - Math.PI / 2; return at(67, a, `<path d="M-4.300 -3.700h8.600v7.400h-8.600z" fill="none" stroke="${ink}" stroke-width=".7"/><path d="${dot(0, 0, .85) + dot(-2.300, -1.900, .7) + dot(2.300, -1.900, .7) + dot(-2.300, 1.900, .7) + dot(2.300, 1.900, .7)}" fill="${ink}"/>`); }).join('');
    const ray = (a, big) => { const w = big ? .15 : .1, r = big ? 98 : 91; return `<path d="M${pt(r, a)}L${pt(72.500, a - w)}A72.500 72.500 0 0 1 ${pt(72.500, a + w)}Z" fill="${big ? ink : two}" stroke="${ground}" stroke-width="1.4"/><path d="M${pt(r - 7, a)}L${pt(75, a - w * .5)}M${pt(r - 7, a)}L${pt(75, a + w * .5)}" stroke="${ground}" stroke-width="1.1"/>${P(dot(Math.cos(a) * 76, Math.sin(a) * 76, 1.300), ground)}`; };
    const step = 'M-4.6 5h9.200v-2.200h-2v-2.200h-1.500v-2.200h-2.200v2.200h-1.500v2.200h-2z';
    const fret = Array.from({ length: 8 }, (_, g) => [.25, .5, .75].map((q, j) => at(j === 1 ? 81.500 : 79, (g + q) / 8 * TAU - Math.PI / 2, `<path d="${step}" transform="scale(${j === 1 ? 1.75 : 1.3})" fill="${j === 1 ? ink : two}"/>` + D(j === 1 ? 1.300 : .9, ground).replace('/>', ` cy="${j === 1 ? 5 : 3.500}"/>`) + D(j === 1 ? 1.700 : 1.200, now).replace('/>', ` cy="${j === 1 ? -9.500 : -8}"/>`))).join('')).join('');
    const ended = [1, 3, 5, 7].map(i => at(33.500, i / 8 * TAU - Math.PI / 2, `<path d="M-8 -7.500h16v15h-16z" fill="none" stroke="${ink}" stroke-width="1"/><g transform="scale(.105)"><path d="${Mark.path(1, 48)}" fill="${ink}" opacity=".5"/></g>`)).join('');
    const nums = Array.from({ length: number }, (_, k) => at(43.300, (sign + .5) / 20 * TAU - Math.PI / 2 + (k - (number - 1) / 2) * .055, D(.95, now))).join('');
    return wrap(D(106, ground) + O(104, 1.200, ink) + P(beads(104, 101.500, .8), ink) + fret + Array.from({ length: 8 }, (_, i) => ray(i / 8 * TAU - Math.PI / 2, !(i % 2))).join('') + O(72, .8, ink) + quin + O(62.300, .9, ink) + cells + O(45, .6, ink) + nums + O(41, .5, ink) + ended + D(20, ground) + O(20, 1.100, ink) + P(petals(16, 12.500, 18.800, .46), two) + D(11.500, now) + O(11.500, .8, ground) + D(3.400, ground), size);
  };

  const RAD = Math.PI / 180, L = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${x}/>`, list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join(''), box = (v, s, size) => `<svg viewBox="${v}" width="${size}" style="max-width:100%;height:auto" aria-hidden="true">${s}</svg>`;
  const days = d => d / 864e5 + 2440587.5 - 2451545, sunLon = n => { const g = (357.529 + .98560028 * n) * RAD; return 280.46 + .9856474 * n + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g); };
  // The water clock. A bowl with a hole in it takes 24 minutes to sink, and sixty of those make a day, counted from sunrise.
  const ghati = (h, [rise]) => { const t = ((h - rise) % 24 + 24) % 24 / .4 + 1e-6; return { n: Math.floor(t) % 60, p: t % 1 }; };
  // where the bowl is, where the water inside it is, and the piece of surface you can still see
  const sunk = p => { const y = -24 + p * 27 + (p > .9 ? (p - .9) * 240 : 0); return { y: f(y), in: f(y + 36 - 36 * p), line: `M-90 6H${y < 6 ? -36 : 90}${y < 6 ? 'M36 6H90' : ''}` }; };
  const bowl = ({ n, p }, { size = 520, disc = '' } = {}) => {
    const { y, in: inside, line } = sunk(p), R = 36, top = 6;
    const lit = (a, b) => { let d = ''; for (let i = a; i < b; i++) { const q = (i + .5) / 60 * TAU - Math.PI / 2; d += dot(Math.cos(q) * 100, Math.sin(q) * 100, (i + 1) % 15 ? 2 : 3.4); } return d; };
    const waves = list(8, r => list(17, i => { const x = -96 + i * 12 + (r % 2) * 6, v = top + 12 + r * 10; return [6, 3.6, 1.4].map(k => `M${f(x - k)} ${v}A${k} ${k} 0 0 1 ${f(x + k)} ${v}`).join(''); }));
    return box('-110 -110 220 220', (disc && P(dot(0, 0, 109), disc)) + `<clipPath id="gh${size}"><circle r="88"/></clipPath><clipPath id="gb${size}"><path class="by" d="${Mark.bowl(0, R - 3)}" transform="translate(0 ${y})"/></clipPath>` + P(lit(0, n + 1), RED) + P(lit(n + 1, 60), INK, ' opacity=".3"') +
      `<g clip-path="url(#gh${size})"><path d="M-90 ${top}H90V90H-90Z" fill="${BLU}"/>${L(waves, CREAM, .8, ' opacity=".6"')}<g class="by" transform="translate(0 ${y})">${P(Mark.bowl(0, R), INK)}${P(Mark.bowl(0, R - 3), '#E0A93F')}</g><g clip-path="url(#gb${size})"><path class="bi" d="M-40 ${inside}H40V90H-40Z" fill="${BLU}"/></g>` +
      `<g class="by" transform="translate(0 ${y})">${P('M-39 -2.5h78v3.5h-78z', INK)}${P(list(9, i => dot(-28 + i * 7, 5, .9)), INK)}${P(dot(0, R - 1.5, 1.8), CREAM)}</g>${L(line, INK, 1.4, ' class="bl"')}</g>` + L(dot(0, 0, 88), INK, 2.4) + L(dot(0, 0, 92.5), INK, .6), size);
  };

  // The moon. Thirty tithis make a lunar month, and each is twelve degrees of distance between the moon and the sun.
  const TITHI = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi'];
  const moonAt = d => { const n = days(d), s = x => Math.sin(x * RAD), M = 134.963 + 13.064993 * n, D = 297.85 + 12.190749 * n, F = 93.272 + 13.22935 * n, G = 357.529 + .98560028 * n, lon = 218.316 + 13.176396 * n + 6.289 * s(M) + 1.274 * s(2 * D - M) + .658 * s(2 * D) + .214 * s(2 * M) - .186 * s(G) - .114 * s(2 * F), e = ((lon - sunLon(n)) % 360 + 360) % 360, i = Math.floor(e / 12) % 30; return { e, i, name: i === 14 ? 'Purnima, the full moon' : i === 29 ? 'Amavasya, the new moon' : TITHI[i % 15] + (i < 15 ? ', with the moon growing' : ', with the moon shrinking') }; };
  const lune = (e, r) => { const w = e <= 180, q = w ? e : 360 - e, c = Math.cos(q * RAD); return `M0 ${-r}A${r} ${r} 0 0 ${w ? 1 : 0} 0 ${r}A${f(Math.max(.01, Math.abs(c) * r))} ${r} 0 0 ${(c > 0) === w ? 0 : 1} 0 ${-r}Z`; };
  const PALE = { base: '#F4F2EB', line: '#8d877a', dot: '#A3452E', leafA: '#b9b2a2', leafB: '#57616A', tooth: '#a59d8b', wave: '#57616A', hub: '#BC8D43' };
  const moon = ({ e, i }, { size = 520 } = {}) => box('-110 -110 220 220', P(dot(0, 0, 72), '#2b2924') + `<clipPath id="mo"><path d="${lune(e, 72)}"/></clipPath><g clip-path="url(#mo)"><g transform="scale(.72)">${Mark.sunSvg(PALE)}</g></g>` + L(dot(0, 0, 72), CREAM, .8) +
    list(30, k => { const a = (k + .5) / 30 * TAU - Math.PI / 2; return `<g transform="translate(${pt(92, a)})">${P(dot(0, 0, 6.4), '#3a3731')}${P(lune(k * 12 + 6, 6.4), k === i ? GLD : CREAM)}${k === i ? L(dot(0, 0, 8.6), GLD, 1.3) : ''}</g>`; }) + L(dot(0, 0, 80), CREAM, .5) + L(dot(0, 0, 104), CREAM, .5), size);
  // the moon on its own: small in the footer, and on the browser tab after dark
  const icon = (e, { dark = '#4a463e', pale = CREAM } = {}) => `<svg viewBox="-54 -54 108 108" aria-hidden="true">${P(dot(0, 0, 50), dark)}${P(lune(e, 50), pale)}</svg>`;
  const tab = e => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160"><rect x="-80" y="-80" width="160" height="160" rx="34" fill="#151412"/>${P(dot(0, 0, 54), '#4a463e')}${P(lune(e, 54), CREAM)}</svg>`;

  return { konark, horses, DAYS, lotus, twelve, month, ADITYA, five, count, SIGN, ghati, bowl, sunk, moonAt, moon, icon, tab };
})();
