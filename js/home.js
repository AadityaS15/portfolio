{
const $ = i => document.getElementById(i), C = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), S = (p, a, b) => C((p - a) / (b - a)), E = x => 1 - (1 - x) ** 3, IO = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, mixN = (a, b, t) => a + (b - a) * t, soft = x => x * x * x * (x * (x * 6 - 15) + 10);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, phone = matchMedia('(hover:none) and (pointer:coarse)').matches, secs = [...document.querySelectorAll('[data-p]')], M = Mark;
let W, H, full, D, y = scrollY, slow = y, dt = 16, mx = 0, my = 0, tx = 0, ty = 0, manual = 0, t0 = 0;

// Where each Indian script's own top line sits, in ems from the top of its box: find the baseline, then go up by what the typeface says
const HEAD = { hi: .022, pa: .036 }, TOP = { hi: 1276 / 2000, pa: 1227 / 2000 };
const heads = () => { for (const k of ['hi', 'pa']) { const b = document.createElement('b'); b.className = 'w ' + k; b.lang = k; b.style.cssText = 'font-size:200px;visibility:hidden'; b.innerHTML = (k === 'hi' ? 'त' : 'ਰ') + '<i style="display:inline-block;width:1px;height:0"></i>'; document.body.append(b); HEAD[k] = (b.lastChild.getBoundingClientRect().bottom - b.getBoundingClientRect().top) / 200 - TOP[k]; b.remove(); } document.documentElement.style.setProperty('--hk', HEAD.hi); };
const tpl = (w1, w2, lat) => `<div class="half up"><div class="pool"><canvas></canvas></div>${lat ? `<div class="lat"><span>Aaditya</span> <span>Sabharwal</span></div>` : ''}</div><div class="half dn"><i class="run"></i><i class="run"></i><i class="run"></i><div class="pool"><canvas></canvas></div><b class="w hi" lang="hi">${w1}</b><b class="w pa" lang="pa">${w2}</b></div>${lat ? `<b class="w hi arch" lang="hi">${w1}</b>` : ''}`;
$('name').innerHTML = tpl('आदित्या', 'ਸਭਰਵਾਲ', 1); $('name2').innerHTML = tpl('साथ', 'ਸਾਥ', 0);
const parts = root => ({ root, up: root.querySelector('.up'), dn: root.querySelector('.dn'), cv: [...root.querySelectorAll('canvas')], lat: root.querySelector('.lat'), run: [...root.querySelectorAll('.run')], w: [...root.querySelectorAll('.dn .w')], arch: [...root.querySelectorAll('.arch')] });
const A = parts($('name')), B = parts($('name2'));
const width = (el, fs) => { el.style.fontSize = '100px'; const w = el.getBoundingClientRect().width; if (fs) el.style.fontSize = fs + 'px'; return w; };

// The name fits exactly into the two spaces the cut sun leaves open: as wide as the sun above, as wide as the sun below
function lay(q, closing) {
  const wide = W > 760 && W > H * .95, L = q.L = Math.round(H * (closing ? .46 : .5)), pad = C(W * .05, 18, 80); q.wide = wide; q.one = wide && !closing;
  const R = q.R = Math.round(closing ? Math.min(W * .25, H * .33) : wide ? Math.min(W / 4 - pad * .35, H * .4) : W * .31), phoneRoom = W * .5;
  q.X = closing ? 0 : wide ? R : 28 + phoneRoom + R - W / 2;                // how far each half ends up from the middle
  const room = closing ? Math.min(W / 2 - R - pad * 1.2, R * 1.5) : wide ? 2 * R : phoneRoom, left = wide ? W / 2 - 2 * R : 18, right = wide ? W / 2 + 2 * R : W - 18;
  q.root.style.setProperty('--R', R + 'px');
  if (q.lat) { q.lat.style.whiteSpace = 'nowrap'; [...q.lat.children].forEach(s => s.style.display = wide ? 'inline' : 'block'); const fs = 100 * room * .985 / width(q.lat); q.lat.style.fontSize = fs + 'px'; q.lat.style.left = left + 'px'; q.latH = q.lat.offsetHeight; }
  const [a, b] = q.w, wa = width(a), wb = width(b), gap = 24; let fs;
  if (closing) fs = 100 * room / Math.max(wa, wb); else fs = wide ? 100 * room * .985 / (wa + wb + gap) : 100 * room / Math.max(wa, wb);
  q.fs = fs; const th = q.th = Math.max(2, .086 * fs); q.root.style.setProperty('--th', th + 'px'); q.root.style.setProperty('--L', L + 'px');
  const k = fs / 100, pos = closing ? [[(W / 2 - R - wa * k) / 2, 0], [W - (W / 2 - R) / 2 - wb * k / 2, 0]] : wide ? [[right - (wa + wb + gap) * k, 0], [right - wb * k, 0]] : [[right - Math.max(wa, wb) * k, 0], [right - wb * k, fs * .84]];
  q.at = pos; [[a, q.arch[0], 'hi'], [b, q.arch[1], 'pa']].forEach(([el, ar, s], i) => { const hx = HEAD[s], x = pos[i][0], t = pos[i][1] - hx * fs - .7; el.style.fontSize = fs + 'px'; el.style.left = x + 'px'; el.style.top = t + 'px'; el.dataset.h = hx; if (!ar) return; ar.style.fontSize = fs + 'px'; ar.style.left = x + 'px'; ar.style.top = L + t + 'px'; const c = document.createRange(), n = el.lastChild, at = n.data.indexOf('दि'); c.setStart(n, at); c.setEnd(n, at + 2); const box = c.getBoundingClientRect(), me = el.getBoundingClientRect(), a0 = box.left - me.left; ar.style.clipPath = `inset(-.5em ${me.width - a0 - fs * .9}px calc(100% - ${hx * fs - 1.5}px) ${a0 - fs * .02}px)`; });
  q.ends = wide || closing ? [[pos[0][0], pos[0][0] + wa * k], [pos[1][0], pos[1][0] + wb * k]] : [[pos[0][0], pos[0][0] + wa * k]];
  q.cv.forEach(c => { c.width = 2 * R * D; c.height = R * D; }); q.was = '';
}
// say: how much of the words is showing, drawn: how much of the line, rise: how far the sun is up, apart: 0 whole and 1 fully slid
function pose(q, { drawn = 1, rise = 1, apart = 1, lat = 1, say = 1, open = 0, turn = 0, colour = 0, rich = 1 }) {
  const { R, L, X, th, fs } = q, up = -open * (L + 30), dn = open * (full - L + 30);
  q.up.style.transform = `translateY(${up}px)`; q.dn.style.transform = `translateY(${dn}px)`;
  const key = [phone ? Math.round(turn * 400) : turn.toFixed(3), colour.toFixed(2), rich.toFixed(2)].join(); if (key !== q.was && open < .999) { q.was = key; q.cv.forEach((c, i) => { const g = c.getContext('2d'); g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, 2 * R, R); if (phone && (colour < .005 || colour > .995)) M.turnSun(g, R, i ? 0 : R, R - .5, turn, D, colour > .5); else M.sun(g, R, i ? 0 : R, R - .5, { half: i ? -1 : 1, turn, colour, rich }); }); }
  q.cv[0].style.transform = `translate(${W / 2 - R + X * apart}px,${(1 - rise) * R}px)`; q.cv[1].style.transform = `translate(${W / 2 - R - X * apart}px,${-(1 - rise) * R}px)`;
  if (q.lat) q.lat.style.transform = `translateY(${(1 - lat) * (q.latH + 6)}px)`;
  // the long line gives way to each word, because the letters bring their own piece of it
  const on = say > .01, seg = []; let x = 0; if (on) for (const [a, b] of q.ends) { seg.push([x, a + th * .2]); x = b - th * .2; } seg.push([x, W]);
  q.run.forEach((e, i) => { const s = seg[i]; e.style.display = s ? 'block' : 'none'; if (s) { e.style.left = s[0] + 'px'; e.style.width = Math.max(0, Math.min(s[1], W * drawn) - s[0]) + 'px'; } });
  q.w.forEach((e, i) => { const h = e.dataset.h * fs - .2; e.style.clipPath = `inset(${h}px -.3em ${(1 - say) * 78}% -.3em)`; e.style.visibility = on ? 'visible' : 'hidden'; if (!q.arch[i]) return; q.arch[i].style.visibility = say > .9 ? 'visible' : 'hidden'; q.arch[i].style.transform = `translateY(${dn}px)`; });
}

const cv = $('tun'), g = cv.getContext('2d');
// How tall the word in the doorway really is, from the top of the curve on दि to the end of the line under it, so it can sit clear of the opening
const word = { half: 1, mid: 0, wide: 1 };
const doorway = () => { const d = $('door'), b = d.firstElementChild, line = d.lastElementChild, fs = parseFloat(getComputedStyle(b).fontSize), c = document.createElement('canvas').getContext('2d'); c.font = `600 ${fs}px "Anek Devanagari"`; const m = c.measureText(b.textContent), base = b.offsetTop + (b.offsetHeight - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent, top = base - m.actualBoundingBoxAscent, bottom = line.offsetTop + line.offsetHeight * .84; word.half = (bottom - top) / 2; word.mid = (top + bottom) / 2 - d.offsetHeight / 2; word.wide = Math.max(b.offsetWidth, line.offsetWidth) / 2; };
const size = () => { if ($('home').hidden) return; W = document.documentElement.clientWidth; H = document.querySelector('.job .pin').clientHeight; full = $('top').firstElementChild.clientHeight; D = Math.min(phone ? 1.75 : 2, devicePixelRatio || 1); cv.width = W * D; cv.height = full * D; lay(A, 0); lay(B, 1); doorway(); win.size(); const r = $('roll'); r.style.setProperty('--h', r.offsetHeight / 2 - 20 + 'px'); field.size(); measure(); };
// Where everything is, measured once. Asking the browser for a position while the page moves makes it lay the page out again every time.
const spot = new Map(), T = e => spot.get(e).t, HT = e => spot.get(e).h; let tall = 0, horsesW = 1;
const measure = () => { if ($('home').hidden) return; for (const e of new Set([...secs, $('other'), $('writing'), $('work'), $('contact')])) spot.set(e, { t: e.offsetTop, h: e.offsetHeight }); tall = document.documentElement.scrollHeight; horsesW = $('horses').clientWidth; seen.clear(); };
// Only touch the page when something has changed
const seen = new Map(), fresh = (k, v) => seen.get(k) !== v && (seen.set(k, v), true);
addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; tx = e.clientX / W - .5; ty = e.clientY / H - .5; });

// his paper tunnel, redrawn live: four walls of strips, neighbouring walls out of step, edges a little off as if cut by hand
const rnd = n => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x) - .5; };
function tunnel(p, t) {
  const dw = Math.min(W * .335, H * .7), dh = Math.min(H * .17, W * .15), grow = 1 + Math.pow(S(p, .12, .7), 2.4) * Math.max(W / dw, H / dh) * 1.15, hw = dw * grow, hh = dh * grow, R = 1.115, ph = t * .34 + p * 5, fr = ph % 1, id = Math.floor(ph);
  g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = M.CREAM; g.fillRect(0, 0, W, full);
  const n = Math.ceil(Math.log(1 + Math.max((W / 2 - hw) / W, (full - H / 2 - hh) / H, 0) * 5 + .35) / Math.log(R)) + 2, cx = W / 2, cy = H / 2;
  const at = j => { const k = Math.max(1, R ** (j + fr)), o = 1 / k, q = j - id, w = W * .012 * k, X = hw + (k - 1) * W * .2, Y = hh + (k - 1) * H * .2; return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => [cx + mx * W * .05 * o + a * X + (k > 1 ? rnd(q * 4 + i) * w * .4 : 0), cy + my * H * .05 * o + b * Y + (k > 1 ? rnd(q * 9 + i) * w * .3 : 0)]); };
  let O = at(n); g.fillStyle = M.INK;
  for (let j = n; j > -1; j--) { const I = at(j - 1); for (let s = 0; s < 4; s++) { if (((j - id + s) % 2 + 2) % 2) continue; const u = (s + 1) % 4; g.beginPath(); g.moveTo(...O[s]); g.lineTo(...O[u]); g.lineTo(...I[u]); g.lineTo(...I[s]); g.fill(); } O = I; }
  g.beginPath(); O.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...q)); g.fill();
  // it grows with the doorway and never faster than it, and it sits a little below the middle because the curve on दि reaches up
  const want = 1 + S(p, .1, .6) * 1.1, fits = Math.min(hh * .84 / word.half, hw * .94 / word.wide), z = -Math.log(Math.exp(-9 * want) + Math.exp(-9 * fits)) / 9; $('door').style.transform = `translate(-50%,-50%) translate(${mx * W * .05}px,${my * H * .05 + hh * .035 - word.mid * z}px) scale(${z})`; $('door').style.opacity = 1 - S(p, .46, .6);
  const h = E(S(p, .62, .76)); $('hello').style.opacity = h; $('hello').style.transform = `translateY(${(1 - h) * 50}px)`; $('hello').style.visibility = h > .02 ? 'visible' : 'hidden';
}

const setGate = o => { $('gate').classList.toggle('no', o); $('in').ariaPressed = !o; $('out').ariaPressed = o; $('say').textContent = o ? 'Blocked' : 'Allowed'; $('why').textContent = o ? 'Unknown network. The list stays shut and the attempt is logged.' : 'Office network and a known computer. The list opens.'; };
$('in').onclick = () => { manual = 1; setGate(false); }; $('out').onclick = () => { manual = 1; setGate(true); };
const win = SlidingWindow($('win'), { light: phone });
// Unacademy: the share of students who come without ads, out of ten. Scrolling moves it until somebody takes over.
let plusHand = 0, plusN = -1, plusAt = null, plusTo = 0;
const setPlus = n => { if (n === plusN) return; plusN = n; plusTo = Plus.run({ free: n }).lakh; [...$('plus-ten').children].forEach((b, i) => { b.dataset.on = i < n; b.ariaPressed = i < n; }); $('plus-say').textContent = `${['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'All ten'][n]}${n === 10 ? '' : ' of every ten'} ${n === 1 ? 'comes' : 'come'} without an ad. That’s the first year of a pilot with 10,000 students. Tap a circle to change it.`; };
$('plus-ten').innerHTML = Array.from({ length: 10 }, (_, i) => `<button type="button" aria-label="${i + 1} in ten without ads"></button>`).join(''); [...$('plus-ten').children].forEach((b, i) => b.onclick = () => { plusHand = 1; setPlus(plusN === i + 1 ? i : i + 1); });
const field = M.field($('field'), { light: phone }); let said = -1;
const act = {
  open(p, e, ms) {
    const since = calm || scrollY > H ? 99 : (ms - t0) / 1000, o = IO(S(p, .05, .44));
    pose(A, { drawn: IO(S(since, .1, 1)), rise: E(S(since, .8, 2)), apart: IO(S(since, 2.2, 3.5)), lat: E(S(since, 2.9, 3.9)), say: E(S(since, 3.1, 4.1)), open: o, turn: (calm ? 0 : ms / 1000 * .035) + p * 3 });
    $('hint').style.opacity = S(since, 4, 4.5) * (1 - S(p, .01, .05)); if (o > .001) tunnel(S(p, .05, 1), calm ? 0 : ms / 1000);
  },
  join(p, e, ms) { const k = IO(S(p, .05, .62)); pose(B, { apart: (1 - k) * (W / 2 + B.R) / Math.max(1, B.X || 1), say: E(S(p, .55, .8)), turn: (1 - k) * 2.4 + (calm ? 0 : ms / 1000 * .03), colour: IO(S(p, .5, .92)) }); const d = $('saath'), w = S(p, .74, .9); d.style.top = B.L + B.R + Math.max(18, H * .035) + 'px'; d.style.opacity = w; },
  win(p) { win.set(IO(S(p, .1, .78))); },
  plus(p) { if (!plusHand) setPlus(Math.round(mixN(1, 6, S(p, .08, .7)))); if (plusAt === plusTo) return; plusAt = plusAt === null || calm ? plusTo : plusAt + (plusTo - plusAt) * (1 - Math.exp(-dt / 110)); const there = Math.abs(plusTo - plusAt) < .4; if (there) plusAt = plusTo; Plus.sun($('plus-sun'), plusAt, { moving: !there }); },
  zest(p) { const o = E(S(p, .05, .7)), n = v => Math.round(v * o); $('thali').style.transform = `rotate(${(1 - o) * -70}deg) scale(${.86 + .14 * o})`; $('zest-ring').setAttribute('stroke-dasharray', `${74 * o} 100`); $('kcal').textContent = n(520); $('z1').textContent = n(18) + ' g protein'; $('z2').textContent = n(82) + ' g carbs'; $('z3').textContent = n(11) + ' g fat'; },
  lamp(p) { const o = IO(S(p, .02, .8)); $('night').style.setProperty('--r', 8 + o * 110); $('night').style.setProperty('--x', 26 + o * 24 + '%'); },
  gate(p) { if (!manual) setGate(p > .5); },
  roll(p) { $('roll').style.setProperty('--o', .04 + .96 * IO(S(p, 0, .7))); },
  many(_, e, ms) {
    // one thing at a time, and each one comes to rest before the next: cut and slide, hold, step back while the others come up, rings, colour, step back again
    const p = C((slow - T(e)) / (HT(e) - H)), low = Math.min(W, H), reach = z => z * Math.hypot(W, H) / low / 2, far = soft(S(p, .25, .56)), last = soft(S(p, .88, 1));
    field({ zoom: Math.exp(mixN(mixN(Math.log(1.3), Math.log(6), far), Math.log(15), last)), slide: soft(S(p, .05, .19)), grow: p > .6 ? 999 : mixN(.4, reach(6) + 3.2, S(p, .25, .58) ** 1.25), rings: 1 + 4 * soft(S(p, .61, .74)), wave: .3 * last, time: calm ? 0 : ms / 2600, colour: mixN(mixN(0, 3 * H / low + 1.6, S(p, .77, .89)), 7.5 * H / low + 2.5, last) });
    say(p < .25 ? 0 : p < .6 ? 1 : p < .76 ? 2 : 3);
  }
};
const TOLD = ['One circle, cut once. Slide one half until its corner meets the centre of the other.', 'Do the same thing to every circle in every row.', 'Now put rings inside. They join up across the cut by themselves.', 'Then the colours, one row at a time. They’re based on stones set into the Taj Mahal, like carnelian, lapis, jade and turquoise.'];
let telling = 0; const say = k => { if (k === said) return; const first = said < 0; said = k; const box = $('many-say').parentNode; clearTimeout(telling); if (first || calm) { $('many-say').textContent = TOLD[k]; return; } box.classList.add('off'); telling = setTimeout(() => { $('many-say').textContent = TOLD[k]; box.classList.remove('off'); }, 300); };
// Cheriyal: seven recordings on one cloth
{ const Ch = Cheriyal, paths = Pages.cloth; let at = 0;
  $('cloth').innerHTML = [[41, 11, 'all', 112], [7, 16, 'home', 84], [19, 9, 'one', 124], [88, 13, 'all', 92], [64, 12, 'home', 108], [23, 18, 'one', 76], [131, 14, 'all', 94]].map(([seed, n, g, h]) => { const r = `<g transform="translate(0 ${at})"><path d="M0 0h1200v${h}H0z" fill="${Ch.ground[g].bg}"/>${paths(Ch.border(Ch.voice(seed, n), 1200, h), Ch.ground[g], 1.3)}<path d="M0 0h1200v5H0z" fill="#120A07"/></g>`; at += h; return r; }).join('');
  // hundreds of flowers as live shapes are slow to unroll, so once they're drawn they're kept as one picture
  const sv = $('cloth'), pic = new Image(), src = new XMLSerializer().serializeToString(sv).replace('<svg', '<svg width="1800" height="1035"'); pic.onload = () => { const c = document.createElement('canvas'); c.width = phone ? 1000 : 1800; c.height = c.width * .575; c.getContext('2d').drawImage(pic, 0, 0, c.width, c.height); c.style.cssText = 'display:block;width:100%;height:100%'; c.setAttribute('role', 'img'); c.ariaLabel = sv.getAttribute('aria-label'); sv.replaceWith(c); }; pic.src = 'data:image/svg+xml,' + encodeURIComponent(src); }
// the list
$('list').innerHTML = [['jamphy', 'Jamphy', 'Interactive prep for IIT JAM Physics.'], ['akshayguna', 'Akshayguna<sup>™</sup>', 'My family’s interiors business.'], ['educrm', 'EduCRM', 'A working demo of CRM software for coaching institutes.'], ['cheriyal', 'Cheriyal Studio', 'An interactive platform for learning Cheriyal scroll painting, designed around the painter.', 'चेरियाल स्टूडियो'], ['unacademy', 'Unacademy Plus', 'A case study on the go-to-market (GTM) strategy for Unacademy’s Plus course.'], ['zest', 'Zest', 'A nutrition tracker that works from a photo of your plate.']].map(([k, n, d, h]) => `<li><a href="#work-${k}"><strong>${n}</strong><em>${d}</em>${h ? `<span class="hang" lang="hi" aria-hidden="true">${h}</span>` : ''}<img src="work/${k}.webp" alt="" width="1200" height="750" loading="lazy"></a></li>`).join('');
document.querySelectorAll('.edge').forEach(e => e.innerHTML = M.edge({ ground: '#151412', b: '#b9b29f', c2: '#6f695b' }));
$('bar-mark').innerHTML = M.logo(56);
$('copy').onclick = async e => { try { await navigator.clipboard.writeText('aaditya.sabharwal26@iimb.ac.in'); e.target.textContent = 'Copied'; } catch { e.target.textContent = 'Select the address to copy'; } };
// Aaditya means the sun, so the page knows when it comes up in Delhi and when it goes down. Standard sunrise equation, good to a minute or two.
const DELHI = [28.6139, 77.209], sunAt = (day, rise) => { const r = Math.PI / 180, noon = Math.round(day / 864e5 + 2440587.5 - 2451545) - DELHI[1] / 360, M0 = (357.5291 + .98560028 * noon) % 360, c = 1.9148 * Math.sin(M0 * r) + .02 * Math.sin(2 * M0 * r) + .0003 * Math.sin(3 * M0 * r), L = (M0 + c + 282.9372) % 360, peak = 2451545 + noon + .0053 * Math.sin(M0 * r) - .0069 * Math.sin(2 * L * r), dec = Math.asin(Math.sin(L * r) * Math.sin(23.4397 * r)), h = Math.acos((Math.sin(-.833 * r) - Math.sin(DELHI[0] * r) * Math.sin(dec)) / (Math.cos(DELHI[0] * r) * Math.cos(dec))) / r; return new Date((peak + (rise ? -h : h) / 360 - 2440587.5) * 864e5); };
const hour = d => new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(d), near = d => hour(new Date(+d + 3e4));
// How open the lotus is. It starts half an hour before sunrise and has shut an hour after sunset.
const daylight = (t, up, down) => soft(S(t, up - 18e5, +up + 54e5)) * (1 - soft(S(t, down - 36e5, +down + 36e5)));
let light = 1, beadAt = -1, moonWas = '', cupN = 0; const Su = Suns, tabIcon = document.querySelector('link[rel=icon]'), dayIcon = tabIcon.href;
const clock = () => { const now = new Date(), ist = new Date(+now + 198e5), noon = Math.floor(ist / 864e5) * 864e5 + 234e5, up = sunAt(noon, 1), down = sunAt(noon, 0), h = ist / 36e5 % 24, bead = Math.floor(h * 20);
  $('delhi').textContent = `It’s ${hour(now)} here. ` + (now < up ? `The sun comes up at ${near(up)}.` : now < down ? `The sun goes down at ${near(down)}.` : `The sun comes up at ${near(sunAt(noon + 864e5, 1))}.`);
  light = daylight(now, up, down); cupN = Su.ghati(h, [(+up + 198e5) / 36e5 % 24]).n;
  // after sunset the tab shows tonight's moon, and in the morning it's my mark again
  const moon = Su.moonAt(+now), night = now < up || now > down, key = (night ? 'n' : 'd') + Math.round(moon.e); if (key !== moonWas) { moonWas = key; tabIcon.href = night ? 'data:image/svg+xml,' + encodeURIComponent(Su.tab(moon.e)) : dayIcon; $('moon').innerHTML = Su.icon(moon.e, { dark: M.INK, pale: '#E8C36A' }); $('moon-t').textContent = moon.name.split(',')[0] + '.'; }
  if (bead === beadAt) return; beadAt = bead; $('wheel').innerHTML = Su.konark(h, { ground: M.CREAM }); $('horses').innerHTML = Su.horses(ist.getUTCDay(), { now: '#D9653F' });
};
clock(); setInterval(clock, 20000);

// One ground under all the projects. Each seam is [what's leaving, what's arriving]. Colours are mixed in OKLab, so red goes to amber through orange and not through mud.
// There's one on the last line of the contents, growing out of that line, and each project page ends on one. At night it's shut, and it opens if somebody points at it.
const blooms = [...document.querySelectorAll('.lotus')].map(e => { const q = { e, at: -1, over: 0, run: 0 }, draw = o => { if (Math.abs(o - q.at) < .002) return; q.at = o; const own = e.id === 'list-lotus'; e.firstElementChild.innerHTML = Su.lotus(o, { ink: 'currentColor', line: own ? parseFloat(getComputedStyle($('list').querySelector('a')).borderBottomWidth) / e.clientWidth * 316 : 0 }); }; q.rest = () => draw(light);
  const go = () => { cancelAnimationFrame(q.run); const from = q.at, to = q.over ? 1 : light, t0 = performance.now(), tick = t => { const k = calm ? 1 : C((t - t0) / 1100); draw(mixN(from, to, soft(k))); if (k < 1) q.run = requestAnimationFrame(tick); }; q.run = requestAnimationFrame(tick); };
  // it opens once when it comes into view, and then goes back to what the real sun is doing
  if (!calm) new IntersectionObserver(([x], o) => { if (!x.isIntersecting) return; o.disconnect(); q.over = 1; go(); setTimeout(() => { q.over = 0; go(); }, 2600); }, { threshold: .9 }).observe(e);
  e.onpointerenter = () => { q.over = 1; go(); }; e.onpointerleave = () => { q.over = 0; go(); }; return q; });
// The stories. Press an object and it grows into its own page, with what it is and why it's here.
{ const box = $('story'), thing = $('story-thing'), day = () => { const t = new Date(Date.now() + 198e5), start = Math.floor(t / 864e5) * 864e5 - 198e5; return { start, min: (Date.now() - start) / 6e4, wd: t.getUTCDay(), up: sunAt(start + 432e5, 1), down: sunAt(start + 432e5, 0) }; };
  const slider = d => `<label>Move the time <output id="story-o"></output><input id="story-r" type="range" min="0" max="1439" step="3" value="${Math.floor(d.min)}"></label>`;
  const STORY = {
    wheel: { from: () => $('wheel'), b: M.CREAM, f: M.INK, html: d => `<h2 id="story-h">The Konark wheel</h2><p>The Sun Temple at Konark, in Odisha, is a chariot made of stone. It was built in the 13th century for Surya, the sun, and it stands on twenty-four carved wheels. Aaditya means the sun, so I wanted a piece of it here.</p><p>The wheels are read as sundials. Each wide spoke is three hours and the thin ones split that in half. Between them are beads, three minutes each, and the shadow of the axle falls on the one it is now.</p><p>Mine runs on Delhi time. Midnight is at the top and it goes anticlockwise, which is how the one at the temple is read.</p>${slider(d)}`,
      draw: m => { thing.innerHTML = Su.konark(m / 60, { ground: M.CREAM }); return `bead ${Math.floor(m / 3) + 1} of 480`; } },
    horses: { from: () => $('horses'), b: M.INK, f: M.CREAM, html: d => `<h2 id="story-h">Seven horses</h2><p>Surya crosses the sky in a chariot, and seven horses pull it. At Konark they’re carved in stone at the front, as if they’re pulling the whole temple.</p><p>People often read them as the seven days of the week, so here each horse is a day. Today is ${Su.DAYS[d.wd]}, and that’s the one in colour. Ravivar is Sunday, the sun’s own day, so it runs in front. The manes are cut from the same half circles as my mark.</p>`,
      draw: (m, d) => { thing.innerHTML = Su.horses(d.wd, { names: 1 }); return ''; } },
    lotus: { b: '#E3B7B0', f: M.INK, html: d => `<h2 id="story-h">The cut lotus</h2><p>One of the Buddha’s old names is Ādiccabandhu, kinsman of the sun. Ādicca is how you say Aaditya in Pali.</p><p>The stone railings around the early stupas are covered in lotuses. There are full ones in the middle of the posts, and half ones at the top and the foot. I took one, cut it along a line and slid the halves apart, the same way my mark is made.</p><p>It follows the sun in Delhi. Today it opens at ${near(d.up)} and starts to shut before ${near(d.down)}.</p>${slider(d)}`,
      draw: (m, d) => { const o = daylight(d.start + m * 6e4, d.up, d.down); thing.innerHTML = Su.lotus(o, { ink: M.INK }); return o < .05 ? 'shut' : o > .95 ? 'open' : m < 720 ? 'opening' : 'closing'; } },
    month: { b: M.CREAM, f: M.INK, html: () => `<h2 id="story-h">This month’s petal</h2><p>The old books don’t name one sun. They name twelve, the Adityas, one for each month of the year. My name comes from them.</p><p>So the sun in the opening has twelve petals in its middle ring, and the one for this month is gold. It moves on in the middle of the month, when the sun enters the next sign.</p><p>The names here follow the Bhagavata Purana. Other Puranas put them in a different order.</p><label>Move the month <output id="story-o"></output><input id="story-r" type="range" min="0" max="11" step="1" value="${Su.month(Date.now())}"></label>`,
      first: () => Su.month(Date.now()), draw: m => { thing.innerHTML = Su.twelve(m, { lit: '#E8A33A' }); return ''; }, say: m => `${Su.ADITYA[m][0]}, ${Su.ADITYA[m][1]}` },
    ghati: { b: '#E9DFC9', f: M.INK, html: d => `<h2 id="story-h">The sinking bowl</h2><p>Before clocks, people floated a copper bowl with a tiny hole in it. Water came in slowly, and after 24 minutes the bowl went under. That was one ghati, and sixty of them made a day.</p><p>When it sank, somebody struck a gong and floated it again. The gong was a ghanta, and that’s the Hindi word for an hour now.</p><p>Here it goes down once between two projects, as fast as you scroll. The one on this page is running on Delhi time, counted from sunrise.</p>${slider(d)}`,
      draw: (m, d) => { const g = Su.ghati(m / 60, [(d.up - d.start) / 36e5]); thing.innerHTML = Su.bowl(g); return `ghati ${g.n + 1} of 60`; } },
    moon: { b: M.INK, f: M.CREAM, html: () => `<h2 id="story-h">Tonight’s moon</h2><p>In an old Vedic reading, one ray of the sun has the job of lighting the moon. So the sun doesn’t leave at night. You’re just seeing it second-hand.</p><p>This is my sun with the real moon’s shape cut out of it. The ring is thirty tithis, one lunar month, and the gold one is today.</p><p>Look at the browser tab after sunset in Delhi. My mark goes away and the moon comes up there, in the shape it really has that night.</p><label>Move the day <output id="story-o"></output><input id="story-r" type="range" min="0" max="29" step="1" value="0"></label>`,
      first: () => 0, draw: m => { thing.innerHTML = Su.moon(Su.moonAt(Date.now() + m * 864e5)); return ''; }, say: m => `${m ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' }).format(new Date(Date.now() + m * 864e5)) : 'Today'}, ${Su.moonAt(Date.now() + m * 864e5).name}` }
  };
  let src = null, moving = 0; const NAME = 'viewTransitionName';
  // the small one and the big one share a name for the length of the move, so the browser carries one into the other
  const move = async (from, to, fn) => { if (calm || !document.startViewTransition) return fn(); moving = 1; from.style[NAME] = 'thing'; const v = document.startViewTransition(() => { from.style[NAME] = ''; fn(); to.style[NAME] = 'thing'; }); try { await v.finished; } catch { } to.style[NAME] = ''; moving = 0; };
  const open = (k, el) => { if (moving || box.open) return; const s = STORY[k], d = day(); src = el; move(el, thing, () => { box.dataset.k = k; box.style.setProperty('--sb', s.b); box.style.setProperty('--sf', s.f); $('story-t').innerHTML = s.html(d); const r = $('story-r'), put = m => { const say = s.draw(m, d); if (r) $('story-o').textContent = s.say ? s.say(m) : `${near(d.start + m * 6e4 - 3e4)}, ${say}`; }; put(s.first ? s.first() : Math.floor(d.min)); if (r) r.oninput = () => put(+r.value); box.showModal(); box.scrollTop = 0; $('story-x').focus({ focusVisible: false }); }); };
  const shut = () => { if (moving || !box.open) return; move(thing, src, () => box.close()); };
  $('story-x').onclick = shut; box.addEventListener('cancel', e => { e.preventDefault(); shut(); });
  $('made').onclick = () => open('wheel', $('wheel')); $('ask-horses').onclick = () => open('horses', $('horses')); $('ask-moon').onclick = () => open('moon', $('moon')); $('ghati').onclick = () => open('ghati', $('ghati').firstElementChild); $('ask-sun').onclick = () => open('month', A.cv[0]); A.cv.forEach(c => c.onclick = () => open('month', c)); document.querySelectorAll('.lotus').forEach(e => e.onclick = () => open('lotus', e.firstElementChild)); }
const jobs = [...document.querySelectorAll('.job')], other = $('other'), list = $('rows'), bar = $('bar'), ground = $('ground'), theme = document.querySelector('meta[name=theme-color]');
const lin = c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4, gam = c => Math.round(255 * C(c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055));
const toLab = h => { const [r, v, b] = [1, 3, 5].map(i => lin(parseInt(h.slice(i, i + 2), 16) / 255)), l = Math.cbrt(.4122214708 * r + .5363325363 * v + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * v + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * v + .6299787005 * b); return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; };
const toPx = ([L, a, b]) => { const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3; return [gam(4.0767416621 * l - 3.3077115913 * m + .2309699292 * s), gam(-1.2684380046 * l + 2.6097574011 * m - .3413193965 * s), gam(-.0041960863 * l - .7034186147 * m + 1.707614701 * s)]; };
const soil = ground.getContext('2d'), rows = soil.createImageData(1, 64);
const own = (e, k) => e.style.getPropertyValue(k).trim(), stops = [{ b: M.CREAM, f: M.INK }, ...jobs.map(e => ({ b: own(e, '--b'), f: own(e, '--f') })), { b: M.CREAM, f: M.INK }].map(q => ({ ...q, lab: toLab(q.b) })), into = [...jobs, other];
let painted = '', here = 0; const topOf = e => C(1 - (T(e) - y) / H);
// The next colour comes up with the next project, and the edge between them is soft: you can see one page follow another, but there's no hard line. EDGE is how much of the screen the soft part takes.
const EDGE = .34;
const paint = () => {
  let i = 0, s = 0; into.forEach((e, k) => { const v = topOf(e); if (v > 0) { i = k; s = v; } }); const A0 = stops[i].lab, B0 = stops[i + 1].lab, at = v => { const x = C((s * (1 + EDGE) - v) / EDGE); return x * x * (3 - 2 * x); }, key = i + ':' + s.toFixed(4);
  here = at(.9) > .5 ? i + 1 : i; if (key === painted) return; painted = key;
  for (let r = 0; r < 64; r++) { const k = at(1 - r / 63), c = toPx(A0.map((a, j) => mixN(a, B0[j], k))); rows.data.set([c[0], c[1], c[2], 255], r * 4); } soil.putImageData(rows, 0, 0);
};
// The water clock between two projects. It's the same drawing as in its story. The bowl fills as you scroll, and when it goes under, one more bead lights up.
// The drawing is made once for each pair of projects, and after that only the bowl, the water in it and the surface move.
const cup = $('ghati'), cupIn = cup.firstElementChild; let cupAt = '', cupFor = -1, cupParts = null, cupGone = 0;
const dip = () => {
  let k = -1, s = 0; for (let i = 1; i < jobs.length; i++) { const v = topOf(jobs[i]); if (v > .1 && v < .9) { k = i; s = v; } }
  const o = k < 0 ? 0 : soft(S(s, .3, .42)) * (1 - (phone ? soft(S(s, .54, .64)) : soft(S(s, .68, .8)))), key = k + ':' + s.toFixed(3); if (key === cupAt) return; cupAt = key;
  cup.style.opacity = o; cup.style.visibility = o < .02 ? 'hidden' : 'visible'; cup.style.pointerEvents = o > .4 ? 'auto' : 'none'; if (o < .02) return;
  const p = C((s - .36) / (phone ? .19 : .3)), gone = p > .985 ? 1 : 0;
  if (k !== cupFor || gone !== cupGone) { cupFor = k; cupGone = gone; cupIn.innerHTML = Su.bowl({ n: (cupN + gone) % 60, p }, { size: 300, disc: M.CREAM }); cupParts = { y: [...cupIn.querySelectorAll('.by')], in: cupIn.querySelector('.bi'), line: cupIn.querySelector('.bl') }; }
  const q = Su.sunk(p), w = cupIn.clientWidth, mid = H * (1 - (s * (1 + EDGE) - EDGE / 2));
  cupParts.y.forEach(e => e.setAttribute('transform', `translate(0 ${q.y})`)); cupParts.in.setAttribute('d', `M-40 ${q.in}H40V90H-40Z`); cupParts.line.setAttribute('d', q.line);
  cup.style.transform = `translate(${W / 2 - w / 2}px,${H / 2 + (mid - H / 2) * .45 - w / 2}px) scale(${.9 + .1 * o})`;
};
// How much of a project shows. It fades in as it comes up, and it's nearly gone by the time the next one's edge reaches it
const shown = (e, k) => { const a = topOf(e), b = topOf(into[k + 1]), o = soft(S(a, .3, .74)) * (1 - soft(S(b, .14, .56))), pin = e.firstElementChild; if (fresh(e, o + b)) { pin.style.opacity = o; pin.style.visibility = o < .004 ? 'hidden' : ''; pin.style.transform = calm || b <= 0 ? '' : `translateY(${-b * H * .05}px)`; e.classList.toggle('away', o < .35); } return S(a, .34, .94); };
const runs = e => { const k = jobs.indexOf(e); return Math.max(1, T(into[k + 1]) - H - T(e)); };   // how far you scroll while a project is alone on the screen
let barUp = 1, barGoal = 1, barY = 0, tint = ''; const dark = [$('top'), $('writing')], tabs = [...bar.querySelectorAll('nav a')].map(a => [a, $(a.hash.slice(1))]);
function step(ms) {
  for (const s of secs) { const top = T(s) - y, h = HT(s) - H; if (top > H || top < -HT(s)) continue; const job = jobs.indexOf(s), p = C(-top / (job < 0 ? h : runs(s)));
    if (job >= 0) { const near = shown(s, job), t = s.querySelector('h2'); if (fresh(t, near)) { if (!phone) t.style.setProperty('--w', calm ? 100 : 66 + 34 * E(near)); t.style.setProperty('--ln', calm ? 1 : IO(S(near, .2, 1))); } }
    const k = s.dataset.k, v = calm && job >= 0 ? Math.max(p, .8) : p; if (job < 0 || k === 'plus' || fresh(k, v)) act[k](v, s, ms); }
  { const gone = H - (T($('writing')) - y); if (!calm && gone > -H * .2 && gone < H * 2.4) { const d = S(gone, 0, H * 1.7) * W * .3, v = $('horses'); if (fresh(v, d)) v.style.transform = `translateX(${d}px)`; if (fresh('wheel', d)) v.querySelector('.roll-on').style.transform = `rotate(${d / (horsesW / 456 * 34)}rad)`; } }   // they pull as you scroll, and the wheel turns exactly as far as it rolls
  paint(); if (!calm) dip(); { const a = 1 - soft(S(topOf(jobs[0]), .5, .9)), b = soft(S(topOf(other), .22, .6)); if (fresh(list, a)) list.style.opacity = a; if (fresh(other, b)) other.style.opacity = b; }
  const over = dark.some(e => T(e) - y <= 30 && T(e) + HT(e) - y > 30), c = over ? M.CREAM : stops[here].f, g = over ? M.INK : stops[here].b, j = !over && here > 0 && here <= jobs.length; if (c + g !== tint) { tint = c + g; bar.style.color = c; theme.content = g; }
  let on = null; for (const t of tabs) if (T(t[1]) - y <= H * .5) on = t[0]; if (fresh('tab', on)) for (const [a] of tabs) a === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  if (Math.abs(y - barY) > 8) { barGoal = y < barY ? 1 : 0; barY = y; } if (j) barGoal = 1; barUp += (barGoal - barUp) * (1 - Math.exp(-dt / 75)); if (Math.abs(barGoal - barUp) < .02) barUp = barGoal; const f = $('many'), o = (y > tall - full - 4 ? 1 : barUp) * S(y, H * 1.95, H * 2.1) * (1 - S(y, T(f) + H * 1, T(f) + H * 1.3) * (1 - S(y, T(f) + HT(f) - H * .4, T(f) + HT(f) - H * .1))); if (fresh(bar, o)) { bar.style.opacity = o; bar.style.visibility = o < .02 ? 'hidden' : 'visible'; }
}
let before = 0;
function frame(ms) {
  requestAnimationFrame(frame); if ($('home').hidden) { before = ms; return; }
  if (!t0) t0 = ms; dt = Math.min(60, ms - before || 16); before = ms;                 // the same glide on a 60 Hz and a 120 Hz screen
  const ease = k => calm ? 1 : 1 - Math.exp(-dt / k); y += (scrollY - y) * ease(95); if (Math.abs(scrollY - y) < .3) y = scrollY; slow += (y - slow) * ease(150); if (Math.abs(y - slow) < .2) slow = y; mx += (tx - mx) * ease(270); my += (ty - my) * ease(270);
  step(ms);
}
// Tabbing to a link that hasn't come up yet brings its project up first
document.querySelector('main').addEventListener('focusin', e => { const s = e.target.closest('.job'); if (s && e.target.matches(':focus-visible') && s.classList.contains('away')) scrollTo(0, T(s) + runs(s) * .85); });
// Every project page has its own address. Coming back lands you on that project, not at the top.
const view = () => { const page = Pages.all[location.hash]; $('home').hidden = bar.hidden = !!page; Object.keys(Pages.all).forEach(k => $(k.slice(1)).hidden = k !== location.hash); document.title = page ? page[0] + ', Aaditya Sabharwal' : 'Aaditya Sabharwal'; if (page) { page[1](); blooms.forEach(q => q.rest()); scrollTo(0, 0); return; } size(); const to = location.hash.length > 1 && $(location.hash.slice(1)); if (to) { to.scrollIntoView(); if (to.classList.contains('job')) scrollTo(0, T(to) + runs(to) * .85); } y = slow = scrollY; t0 = t0 || 1; step(performance.now()); };
// Going somewhere inside the site is a dissolve too, and not a jump. Browsers that can't do it just go there.
const travel = () => { if (!calm && document.startViewTransition && !document.hidden) document.startViewTransition(view); else view(); };
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); if (a.hash !== location.hash) history.pushState(null, '', a.hash); travel(); });
// A phone fires resize whenever its address bar slides in or out. The page only rebuilds if its own size changed.
const again = () => { const w = document.documentElement.clientWidth, h = document.querySelector('.job .pin').clientHeight; if (w !== W || h !== H || $('home').hidden) size(); };
const go = () => { heads(); size(); blooms.forEach(q => q.e.id === 'list-lotus' && q.rest()); new ResizeObserver(measure).observe($('home')); addEventListener('resize', again); addEventListener('hashchange', travel); if (location.hash) view(); requestAnimationFrame(frame); };
Promise.race([Promise.all([document.fonts.load('850 50px Archivo'), document.fonts.load('600 50px "Anek Devanagari"', 'आ'), document.fonts.load('600 50px "Anek Gurmukhi"', 'ਸ')]), new Promise(r => setTimeout(r, 2500))]).then(go);
}
