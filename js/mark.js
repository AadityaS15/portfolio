// The mark. Aaditya means the sun. One line cuts it, and one half slides along
// until its corner meets the centre of the other half. That's all there is to it.
window.Mark = (() => {
  const INK = '#151412', CREAM = '#F4F2EB', f = n => Math.round(n * 100) / 100;
  // R is the radius, slide is how far the halves have moved apart, counted in radii. 0 is a whole sun and 1 is the mark.
  const dome = (x, R) => `M${f(x - R)} 0A${f(R)} ${f(R)} 0 0 1 ${f(x + R)} 0Z`, bowl = (x, R) => `M${f(x - R)} 0A${f(R)} ${f(R)} 0 0 0 ${f(x + R)} 0Z`;
  const path = (slide = 1, R = 50) => bowl(-slide * R / 2, R) + dome(slide * R / 2, R);
  const svg = ({ slide = 1, color = 'currentColor', size = 48, pad = 0 } = {}) => `<svg viewBox="${-75 - pad} ${-50 - pad} ${150 + 2 * pad} ${100 + 2 * pad}" width="${size}" height="${f(size * (100 + 2 * pad) / (150 + 2 * pad))}" aria-hidden="true"><path d="${path(slide)}" fill="${color}"/></svg>`;

  // The logo. A thin gap along the cut keeps the two halves apart, so it reads as a cut and not as a blob.
  const logo = w => `<svg viewBox="-75 -53 150 106" width="${w}" height="${f(w * 106 / 150)}" aria-hidden="true"><path transform="translate(0 3)" d="${bowl(-25, 50)}" fill="currentColor"/><path transform="translate(0 -3)" d="${dome(25, 50)}" fill="currentColor"/></svg>`;

  // Inside the sun. The Puranas name twelve Adityas, one sun for each month, so every ring here is counted in twelves.
  // A part is [which way it turns, which colour it takes, outline]. Radius 100.
  const TAU = Math.PI * 2, pt = (r, a) => f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r);
  const disc = r => `M${-r} 0a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, band = (r, w) => disc(r + w / 2) + `M${-(r - w / 2)} 0a${r - w / 2} ${r - w / 2} 0 1 1 ${2 * (r - w / 2)} 0a${r - w / 2} ${r - w / 2} 0 1 1 ${-2 * (r - w / 2)} 0Z`;
  const around = (n, fn, off = 0) => Array.from({ length: n }, (_, i) => fn((i + off) / n * TAU - Math.PI / 2, i)).join('');
  const beads = (n, r, b, off = 0) => around(n, a => { const x = Math.cos(a) * r, y = Math.sin(a) * r; return `M${f(x - b)} ${f(y)}a${b} ${b} 0 1 0 ${2 * b} 0a${b} ${b} 0 1 0 ${-2 * b} 0Z`; }, off);
  const petal = (n, r0, r1, half, off = 0, tip = .78) => around(n, a => { const h = half * TAU / n, m = r0 + (r1 - r0) * .5, k = r0 + (r1 - r0) * tip; return `M${pt(r0, a)}C${pt(r0 + (m - r0) * .3, a - h * 1.05)} ${pt(m, a - h * 1.25)} ${pt(k, a - h * .62)}Q${pt(r1 - (r1 - k) * .45, a - h * .2)} ${pt(r1, a)}Q${pt(r1 - (r1 - k) * .45, a + h * .2)} ${pt(k, a + h * .62)}C${pt(m, a + h * 1.25)} ${pt(r0 + (m - r0) * .3, a + h * 1.05)} ${pt(r0, a)}Z`; }, off);
  const tooth = (n, r0, r1, w = .5, off = 0) => around(n, a => { const h = w * TAU / n; return `M${pt(r0, a - h)}L${pt(r1, a)}L${pt(r0, a + h)}A${r0} ${r0} 0 0 0 ${pt(r0, a - h)}Z`; }, off);
  const gem = (n, r0, r1, w, off = 0) => around(n, a => { const m = (r0 + r1) / 2, h = w / m; return `M${pt(r0, a)}L${pt(m, a + h)}L${pt(r1, a)}L${pt(m, a - h)}Z`; }, off);
  // The cut sun itself, bent round into a ring
  const ring = (n, r, R, off = 0) => around(n, a => { const q = (x, y) => { const t = a + x / r; return pt(r + y, t); }; let d = ''; for (const s of [1, -1]) { d += `M${q(s * R / 2 - R, 0)}`; for (let i = 1; i <= 10; i++) { const t = Math.PI - i / 10 * Math.PI; d += `L${q(s * R / 2 + Math.cos(t) * R, s * Math.sin(t) * R)}`; } d += 'Z'; } return d; }, off);
  // The petal for the month we're in. It's drawn right on top of the plain one and turns with it.
  const MONTH = (() => { const n = Date.now() / 864e5 + 2440587.5 - 2451545, g = (357.528 + .9856003 * n) * Math.PI / 180, L = 280.46 + .9856474 * n + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g); return (Math.floor((((L - 24.2 - n / 365.25 * .01396) % 360 + 360) % 360) / 30) + 1) % 12; })();
  const now = (r0, r1, half) => petal(12, r0, r1, half).split('Z')[MONTH] + 'Z';
  const SUN = [
    [0, 'base', disc(100)], [0, 'line', band(96.6, .7)], [1, 'dot', beads(96, 93.6, 1.15)], [0, 'line', band(90.6, .7)],
    [-1, 'leafB', petal(36, 73.5, 89, .5, .5)], [-1, 'base', petal(36, 75.5, 86.4, .33, .5)], [-1, 'leafA', petal(36, 72.5, 88.6, .46)], [-1, 'base', petal(36, 75.5, 85.6, .3)], [-1, 'dot', gem(36, 77, 83.6, .8)],
    [0, 'base', disc(73)], [0, 'line', band(72, .8)], [1, 'tooth', tooth(60, 64.6, 70.2, .5)], [0, 'line', band(63.6, .8)],
    [-1, 'wave', ring(24, 56.6, 4.9)], [-1, 'dot', beads(24, 61, .75, .5) + beads(24, 52.3, .7, .5)], [0, 'line', band(49.8, .8)], [0, 'line', band(48, .35)],
    [1, 'leafA', petal(12, 21, 46.6, .46)], [1, 'base', petal(12, 24, 43.4, .36)], [1, 'leafB', petal(12, 27, 40.4, .22)], [1, 'now', now(21, 46.6, .46)], [1, 'nowIn', now(24, 43.4, .36)], [1, 'now', now(27, 40.4, .22)], [1, 'dot', gem(12, 37, 46.4, 1.9, .5)], [1, 'dot', beads(12, 33.4, 1, .5) + beads(12, 29.8, .7, .5)],
    [0, 'base', disc(22.4)], [0, 'line', band(21.6, .8)], [-1, 'dot', beads(24, 18.8, .85)], [-1, 'leafB', petal(12, 7, 16.8, .47)], [-1, 'base', petal(12, 8.4, 14.6, .28)], [0, 'hub', disc(7.2)], [0, 'base', disc(5)], [0, 'hub', disc(2.4)]
  ];
  const PLAIN = { base: INK, line: '#6f695b', dot: '#b5563c', leafA: '#9b9482', leafB: '#4f6b57', tooth: '#5d584c', wave: '#8a8371', hub: '#bc8d43', now: '#E8A33A', nowIn: INK };
  const FULL = { base: '#FBFAF5', line: '#151412', dot: '#2C4680', leafA: '#A3452E', leafB: '#5C7A62', tooth: '#BC8D43', wave: '#2C4680', hub: '#A3452E', now: '#E8A33A', nowIn: '#FBFAF5' };
  let P2; const mix = (a, b, t) => t <= 0 ? a : t >= 1 ? b : '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  // half: 1 draws only what stands on the line, -1 only what hangs, 0 the whole sun. rich: 0 is a plain black sun, 1 has every ring.
  const sun = (g, x, y, R, { half = 0, turn = 0, rich = 1, colour = 0, from = PLAIN, to = FULL } = {}) => {
    P2 = P2 || SUN.map(p => new Path2D(p[2])); g.save(); g.translate(x, y); g.scale(R / 100, R / 100); g.beginPath(); if (half) { g.arc(0, 0, 100, half > 0 ? Math.PI : 0, half > 0 ? 0 : Math.PI); g.closePath(); g.clip(); }
    SUN.forEach(([dir, role], i) => { g.save(); if (i) g.globalAlpha = rich; if (dir) g.rotate(turn * dir); g.fillStyle = mix(from[role], to[role], colour); g.fill(P2[i]); g.restore(); if (!i && rich <= 0) return; }); g.restore();
  };
  // The same sun for phones. Everything that stands still, everything that turns one way and everything that turns the other way are painted once,
  // onto three pictures, and after that the pictures get turned. Drawing every petal again on every frame is what made phones slow.
  const kept = new Map();
  const turnSun = (g, x, y, R, turn, px, full) => {
    const key = [R, px, full].join(); let b = kept.get(key);
    if (!b) {
      P2 = P2 || SUN.map(p => new Path2D(p[2])); const col = full ? FULL : PLAIN, n = Math.ceil(2 * R * px) + 4, k = R * px / 100;
      const pics = [0, 1, -1].map(dir => { const c = document.createElement('canvas'); c.width = c.height = n; const q = c.getContext('2d'); q.translate(n / 2, n / 2); q.scale(k, k); return { dir, c, q }; });
      // a plain disc hides whatever was under it, so it also gets rubbed out of the two turning pictures
      SUN.forEach(([dir, role], i) => { const me = pics.find(p => p.dir === dir); me.q.fillStyle = col[role]; me.q.fill(P2[i]); if (i && !dir && role === 'base') for (const p of pics) if (p.dir) { p.q.globalCompositeOperation = 'destination-out'; p.q.fill(P2[i]); p.q.globalCompositeOperation = 'source-over'; } });
      b = pics.map(p => [p.dir, p.c, n / px]); if (kept.size > 2) kept.delete(kept.keys().next().value); kept.set(key, b);
    }
    for (const [dir, c, w] of b) { g.save(); g.translate(x, y); if (dir) g.rotate(turn * dir); g.drawImage(c, -w / 2, -w / 2, w, w); g.restore(); }
  };
  const sunSvg = (c = PLAIN, half = 0) => { const k = 'h' + half; return (half ? `<clipPath id="${k}"><path d="${half > 0 ? dome(0, 100) : bowl(0, 100)}"/></clipPath><g clip-path="url(#${k})">` : '<g>') + SUN.filter(p => c[p[1]]).map(([, role, d]) => `<path d="${d}" fill="${c[role]}"/>`).join('') + '</g>'; };

  // A border, like the edge of a saree: a line to stand on, a row of cut suns, beads
  const edge = (c = {}, n = 72) => { const { ground = CREAM, b = INK, c2 = INK } = c, w = 30, W = n * w; let m = '', d = ''; for (let i = -1; i <= n; i++) { const x = i * w, R = 9; m += `M${x - 4.5 - R} 47A${R} ${R} 0 0 0 ${x - 4.5 + R} 47ZM${x + 4.5 - R} 47A${R} ${R} 0 0 1 ${x + 4.5 + R} 47Z`; for (const k of [0, 7.5, 15, 22.5]) d += `M${x + k - 1.5} 66a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0Z`; d += `M${x + 15 - 1.6} 39a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0ZM${x - 1.6} 55a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Z`; } return `<svg class="edge-svg" viewBox="0 29 ${W} 45" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><path d="M0 29h${W}v45H0z" fill="${ground}"/><path d="${m}" fill="${b}"/><path d="${d}M0 29h${W}v4H0zM0 60h${W}v2H0zM0 71h${W}v3H0z" fill="${c2}"/></svg>`; };

  // The field. Every row is a row of suns, cut and slid. Rings, colour and distance are added one at a time.
  // grow is a front moving out from the first circle. When it reaches a circle, that circle comes up out of its own centre as a dot,
  // and it gets cut and slid while it grows, so it arrives already in place. In between, halves never overlap their neighbours.
  const FRAG = `precision highp float;uniform vec2 r;uniform float z,s,wave,rings,col,a,t,flip,grow;uniform vec3 pal[9];
  float ease(float x){x=clamp(x,0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}
  vec3 look(vec2 p,float px){
    float h=floor(p.y*2.),up=1.-mod(h,2.);                       // even strips hold the halves that stand, odd strips the halves that hang
    float v=up>.5?p.y*2.-h:1.-(p.y*2.-h);v*=.5;                  // distance from the line this half sits on
    float row=floor((h+1.)/2.),go=(up>.5?-1.:1.)*(s*.25+wave*.5*sin(row*.9+t));
    float x=p.x+go+.5,cell=floor(x),far=length(vec2(cell,row));
    float e=far<.5?1.:ease((grow-far)/2.4);                      // how grown this circle is: 0 isn't there yet, 1 has landed
    vec2 q=vec2(x-cell-.5-go*(1.-e),v);float d=length(q)*2./max(e,.0001),w=px/max(e,.0001);
    float k=d*rings,i=floor(k),y=w*rings*2.;                     // rings inside each half
    float on=(1.-smoothstep(1.-w*2.,1.,d))*smoothstep(0.,.05,e);float odd=mod(i,2.);float fr=k-i;float ring=mix(1.-odd,odd,smoothstep(1.-y,1.,fr));
    if(rings<1.01)ring=1.;float m=on*ring;
    vec3 ink=pal[0],cream=pal[1],cb=ink;float pick=mod(row,7.),gate=ease(col-abs(row));
    cb=pick<.5?pal[2]:pick<1.5?pal[4]:pick<2.5?pal[3]:pick<3.5?pal[5]:pick<4.5?pal[7]:pick<5.5?pal[6]:pal[8];
    vec3 fg=mix(ink,cb,gate);vec3 o=mix(cream,fg,m);return mix(o,mix(fg,cream,m),flip);}
  void main(){float u=z/min(r.x,r.y),c=cos(a),n=sin(a);vec2 p=(gl_FragCoord.xy-.5*r)*u;vec3 o=vec3(0.);
    for(int i=0;i<LOOKS;i++){float f=float(i);vec2 j=LOOKS>2?vec2(mod(f*2.+1.,5.)-2.,f-1.5)*.25*u:vec2(.25,.25)*(f*2.-1.)*u;vec2 b=p+j;o+=look(mat2(c,-n,n,c)*b,1.1*u);}   // a few looks at each pixel, so the cut stays clean while it moves
    gl_FragColor=vec4(o/float(LOOKS),1.);}`;
  // Ink and paper first, then the stones set into marble: carnelian, jade, lapis, amber, turquoise, garnet, slate
  const PAL = ['#151412', '#F4F2EB', '#A3452E', '#5C7A62', '#2C4680', '#BC8D43', '#4A8583', '#6E2A33', '#57616A'];
  const field = (canvas, { light = 0 } = {}) => {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false }); if (!gl) return flat(canvas);
    const sh = (t, src) => { const x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, `#define LOOKS ${light ? 2 : 4}\n` + FRAG)); gl.linkProgram(P); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const at = gl.getAttribLocation(P, 'v'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const u = {}; for (const n of ['r', 'z', 's', 'wave', 'rings', 'col', 'a', 't', 'flip', 'grow', 'pal']) u[n] = gl.getUniformLocation(P, n);
    gl.uniform3fv(u.pal, PAL.flatMap(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)));
    let w = 1, h = 1, last = ''; const draw = ({ zoom = 2, slide = 1, wave = 0, rings = 1, colour = 0, turn = 0, time = 0, flip = 0, grow = 99 }) => {
      const key = [zoom, slide, wave, rings, colour, turn, wave ? time : 0, flip, grow, w, h].join(); if (key === last) return; last = key;      // nothing moved, so there's nothing to draw
      gl.viewport(0, 0, w, h); gl.uniform2f(u.r, w, h); gl.uniform1f(u.z, zoom); gl.uniform1f(u.s, slide); gl.uniform1f(u.wave, wave); gl.uniform1f(u.rings, rings); gl.uniform1f(u.col, colour); gl.uniform1f(u.a, turn); gl.uniform1f(u.t, time); gl.uniform1f(u.flip, flip); gl.uniform1f(u.grow, grow); gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    draw.size = () => { const d = Math.min(light ? 1.5 : 1.75, devicePixelRatio || 1); w = Math.round(canvas.clientWidth * d); h = Math.round(canvas.clientHeight * d); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } last = ''; }; draw.size(); return draw;
  };
  // The same field without a graphics card
  const flat = canvas => { const draw = ({ zoom = 2, slide = 1, wave = 0, rings = 1, time = 0, grow = 99 }) => {
    const g = canvas.getContext('2d'), w = canvas.width = canvas.clientWidth, h = canvas.height = canvas.clientHeight, c = Math.min(w, h) / zoom; g.fillStyle = CREAM; g.fillRect(0, 0, w, h); g.translate(w / 2, h / 2);
    for (let y = -Math.ceil(h / c / 2) - 1; y <= h / c / 2 + 1; y++) for (const up of [1, 0]) { const go = (slide * .25 + wave * .5 * Math.sin(-y * .9 + time)) * (up ? 1 : -1), W = Math.ceil(w / c / 2) + 2; for (let x = -W; x <= W; x++) for (let k = Math.round(rings), q = Math.min(1, Math.max(0, (grow - Math.hypot(x, y)) / 2.4)), e = x || y ? q * q * (3 - 2 * q) : 1; k > 0 && e > .01; k--) { g.fillStyle = (Math.round(rings) - k) % 2 ? CREAM : INK; g.beginPath(); g.arc((x + go * e) * c, y * c, e * c / 2 * k / Math.round(rings), up ? Math.PI : 0, up ? 0 : Math.PI); g.fill(); } }
  }; draw.size = () => { }; return draw; };
  return { INK, CREAM, PAL, PLAIN, FULL, path, dome, bowl, svg, logo, sun, turnSun, sunSvg, edge, field };
})();
