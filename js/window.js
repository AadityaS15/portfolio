// The window on the Akshayguna screen. Two sashes slide into the wall. Fluted glass is a row of narrow lenses,
// so each rib shows its own squeezed, flipped piece of the website behind it, and the pieces change as it moves.
window.SlidingWindow = (root, { light = 0 } = {}) => {
  const img = root.querySelector('.hole>img'), sash = [...root.querySelectorAll('.sash')], A = Ank, W = 1200, HT = 690, IN = [27, 26.9, 1146, 636.2], SW = IN[2] * .512, SH = IN[3];
  let fin = 'charcoal', glass = 'fluted', open = 0, soft = null, key = '', wide = 0, photo = null;
  const rect = (x0, y0, x1, y1) => [[x0, y0, x1, y0, 'MD', 'MD'], [x1, y0, x1, y1, 'ML', 'ML'], [x1, y1, x0, y1, 'MU', 'MU'], [x0, y1, x0, y0, 'MR', 'MR']], cut = (p, w) => p.map(q => A.piece(q, 1, w / 2));
  const frames = () => {
    const w = 30, y = SH * .6, s = cut([...rect(w / 2, w / 2, SW - w / 2, SH - w / 2)], w), bar = cut([[w - 11, y, SW - w + 11, y, 'v+', 'v-']], 20);
    sash.forEach((e, i) => { const sv = e.querySelector('svg'), hx = i ? w / 2 : SW - w / 2; sv.setAttribute('viewBox', `0 0 ${SW} ${SH}`); sv.setAttribute('preserveAspectRatio', 'none');
      sv.innerHTML = `<path d="M${w} ${w}H${SW - w}V${SH - w}H${w}Z" fill="none" stroke="#050705" stroke-width="5" opacity=".7"/>` + A.draw(bar, 20, fin) + A.draw(s, w, fin) + `<g transform="translate(${hx} ${SH * .44})"><rect x="-4" y="-70" width="13" height="150" rx="6" fill="#000" opacity=".35"/><rect x="-6.5" y="-76" width="13" height="150" rx="6.5" fill="#b9924c"/><rect x="-3.6" y="-72" width="3.4" height="142" rx="1.7" fill="#f0d9a0"/><path d="M-6.5 -54h13M-6.5 52h13" stroke="#7d6029" stroke-width="2"/></g>`; });
    const o = root.querySelector(':scope>svg'), t = 32; o.setAttribute('viewBox', `0 0 ${W} ${HT}`); o.innerHTML = A.draw(cut(rect(t / 2, t / 2, W - t / 2, HT - t / 2), t), t, fin) + `<path d="M${t} ${t}H${W - t}V${HT - t}H${t}Z" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="3"/><path d="M${t + 4} ${HT - t - 5}H${W - t - 4}M${t + 4} ${t + 5}H${W - t - 4}" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>`;
  };
  const size = () => { const d = Math.min(light ? 1.5 : 2, devicePixelRatio || 1); wide = sash[0].clientWidth; sash.forEach(e => { const c = e.querySelector('canvas'); c.width = Math.round(e.clientWidth * d); c.height = Math.round(e.clientHeight * d); }); key = ''; };
  const draw = () => {
    if (!photo) return; const k = [open.toFixed(light ? 3 : 4), glass, wide].join(); if (k === key) return; key = k;
    const go = open * .905 * SW, kx = photo.width / IN[2], ih = photo.height, cover = Math.min(1, (IN[3] / IN[2]) * photo.width / ih), sh = ih * cover;
    if (!soft) { soft = document.createElement('canvas'); soft.width = 44; soft.height = 24; soft.getContext('2d').drawImage(photo, 0, 0, photo.width, sh, 0, 0, 44, 24); }
    sash.forEach((e, i) => {
      const x0 = i ? IN[2] - SW + go : -go; e.style.transform = `translateX(${(i ? go : -go) / SW * 100}%)`;
      const c = e.querySelector('canvas'), g = c.getContext('2d'), u = c.width / SW; g.clearRect(0, 0, c.width, c.height); g.imageSmoothingEnabled = true;
      if (glass === 'frosted') { g.imageSmoothingQuality = 'high'; g.drawImage(soft, x0 * 44 / IN[2], 0, SW * 44 / IN[2], 24, 0, 0, c.width, c.height); g.fillStyle = 'rgba(244,246,241,.34)'; g.fillRect(0, 0, c.width, c.height); }
      else if (glass === 'clear') { g.drawImage(photo, x0 * kx, 0, SW * kx, sh, 0, 0, c.width, c.height); g.fillStyle = 'rgba(190,214,200,.14)'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = 'rgba(255,255,255,.13)'; for (const [a, b] of [[.18, .2], [.43, .06]]) { g.beginPath(); g.moveTo(c.width * (a + .28), 0); g.lineTo(c.width * (a + b + .28), 0); g.lineTo(c.width * (a + b - .1), c.height); g.lineTo(c.width * (a - .1), c.height); g.fill(); } }
      else { const rib = 17, n = Math.ceil(SW / rib), cuts = light ? 4 : 7; for (let r = 0; r < n; r++) for (let q = 0; q < cuts; q++) { const t = (q + .5) / cuts * 2 - 1, mid = (r + .5) * rib + x0, src = Math.min(IN[2] - 4, Math.max(2, mid - t * rib * 2.6 - t ** 3 * rib * 1.4)), dx = (r + q / cuts) * rib; g.drawImage(photo, src * kx, 0, Math.max(1, rib / cuts * kx * 2), sh, dx * u, 0, rib / cuts * u + 1, c.height); }
        const sheen = g.createLinearGradient(0, 0, rib * u, 0); for (const [a, v] of [[0, 'rgba(10,20,14,.34)'], [.16, 'rgba(10,20,14,.05)'], [.34, 'rgba(255,255,255,.30)'], [.5, 'rgba(255,255,255,.05)'], [.84, 'rgba(10,20,14,.07)'], [1, 'rgba(10,20,14,.34)']]) sheen.addColorStop(a, v); for (let r = 0; r < n; r++) { g.save(); g.translate(r * rib * u, 0); g.fillStyle = sheen; g.fillRect(0, 0, rib * u, c.height); g.restore(); } }
    });
  };
  const buttons = (el, list, now, pick, kind) => { list.forEach(([k, name, c]) => { const b = document.createElement('button'); b.type = 'button'; b.ariaPressed = k === now; b.ariaLabel = name; b.title = name; if (kind) { b.className = 'g'; b.textContent = name; } else b.style.setProperty('--c', c); b.onclick = () => { [...el.querySelectorAll('button')].forEach(x => x.ariaPressed = x === b); pick(k); }; el.append(b); }); };
  buttons(document.getElementById('win-fin'), ['charcoal', 'champagne', 'bronze', 'white', 'wood'].map(k => [k, A.FINISH[k][0], `linear-gradient(135deg,${A.FINISH[k][1]} 50%,${A.FINISH[k][2]} 50%)`]), fin, k => { fin = k; frames(); });
  buttons(document.getElementById('win-glass'), [['fluted', 'Fluted'], ['frosted', 'Frosted'], ['clear', 'Clear']], glass, k => { glass = k; key = ''; draw(); }, 1);
  frames();
  // unpack the photo before anyone gets here, at the size this screen needs
  const ready = () => { const c = document.createElement('canvas'); c.width = light ? Math.min(900, img.naturalWidth) : img.naturalWidth; c.height = Math.round(img.naturalHeight * c.width / img.naturalWidth); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); photo = c; key = ''; soft = null; draw(); };
  if (img.complete && img.naturalWidth) ready(); else img.addEventListener('load', ready);
  return { size, set: o => { open = o; draw(); } };
};
