// The painter’s phone: six screens, one action each.
Screens.Painter = { template: `
<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #C3190F; color: #FFF4DC; font-family: 'Anek Telugu', 'Noto Sans Telugu', sans-serif">

<sc-if value="{{ s0 }}" hint-placeholder-val="{{ true }}">
<div style="position: absolute; inset: 0">
<svg viewBox="0 0 390 844" style="position: absolute; inset: 0; width: 100%; height: 100%" aria-hidden="true">
<path d="{{ shut.brow }}" fill="#120A07"></path>
<path d="{{ shut.lid }}" fill="none" stroke="#120A07" stroke-width="15" stroke-linecap="round"></path>
<path d="{{ shut.lash }}" fill="#120A07"></path>
</svg>
<p style="position: absolute; left: 0; right: 0; bottom: 92px; margin: 0; text-align: center; font-size: 46px; line-height: 1.25; font-weight: 700">“విను” అనండి</p>
<button aria-label="విను" onClick="{{ next }}" style="position: absolute; inset: 0; border: 0; background: none; cursor: pointer"></button>
</div>
</sc-if>

<sc-if value="{{ paper }}">
<div style="position: absolute; inset: 0">
<svg viewBox="0 0 390 452" style="position: absolute; left: 0; top: 30px; width: 390px; height: 452px; background: #FFF4DC" role="img" aria-label="కిరణ్ గీసిన జింక కన్ను">
<path d="{{ sk.top }}" fill="none" stroke="#120A07" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="{{ sk.low }}" fill="none" stroke="#120A07" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="{{ sk.ring }}" fill="none" stroke="#120A07" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="{{ sk.pupil }}" fill="#120A07"></path>
</svg>
<svg viewBox="0 0 390 136" style="position: absolute; left: 0; top: 482px; width: 390px; height: 136px; background: #120A07" aria-hidden="true">
<path d="{{ b.vine }}" fill="none" stroke="#FFF4DC" stroke-width="4" stroke-linecap="round"></path>
<path d="{{ b.leaves }}" fill="#2C8A50"></path>
<path d="{{ b.petals }}" fill="#F6B40E" stroke="#120A07" stroke-width="1.6"></path>
<path d="{{ b.inner }}" fill="#C3190F" stroke="#120A07" stroke-width="1"></path>
<path d="{{ b.heart }}" fill="#FFF4DC"></path>
<path d="{{ b.seed }}" fill="#120A07"></path>
<path d="{{ b.dots }}" fill="#FFF4DC"></path>
</svg>
<sc-if value="{{ s1 }}"><p style="position: absolute; left: 28px; right: 28px; top: 652px; margin: 0; font-size: 44px; line-height: 1.22; font-weight: 700">కిరణ్ జింక కన్ను గీశాడు</p></sc-if>
<sc-if value="{{ s2 }}"><div>
<p style="position: absolute; left: 28px; right: 28px; top: 652px; margin: 0; font-size: 52px; line-height: 1.22; font-weight: 700">వింటున్నాను</p>
<p style="position: absolute; left: 28px; right: 28px; top: 734px; margin: 0; font-size: 26px; line-height: 1.3; font-weight: 500">ఆపాలంటే తాకండి</p>
</div></sc-if>
<button aria-label="{{ tapLabel }}" onClick="{{ next }}" style="position: absolute; inset: 0; border: 0; background: none; cursor: pointer"></button>
</div>
</sc-if>

<sc-if value="{{ s3 }}">
<div style="position: absolute; inset: 30px 0; display: flex; flex-direction: column">
<svg viewBox="0 0 390 224" style="display: block; width: 390px; height: 224px; background: #120A07; flex: none" aria-hidden="true">
<path d="{{ b.vine }}" fill="none" stroke="#FFF4DC" stroke-width="5" stroke-linecap="round"></path>
<path d="{{ b.leaves }}" fill="#2C8A50"></path>
<path d="{{ b.petals }}" fill="#F6B40E" stroke="#120A07" stroke-width="1.8"></path>
<path d="{{ b.inner }}" fill="#C3190F" stroke="#120A07" stroke-width="1.2"></path>
<path d="{{ b.heart }}" fill="#FFF4DC"></path>
<path d="{{ b.seed }}" fill="#120A07"></path>
<path d="{{ b.dots }}" fill="#FFF4DC"></path>
</svg>
<button onClick="{{ next }}" style="flex: 1.35; border: 0; background: #F6B40E; color: #120A07; font: 800 104px/1.2 'Anek Telugu', sans-serif; cursor: pointer">ఉంచు</button>
<button onClick="{{ again }}" style="flex: 1; border: 0; border-top: 5px solid #120A07; background: #C3190F; color: #FFF4DC; font: 700 72px/1.2 'Anek Telugu', sans-serif; cursor: pointer">మళ్ళీ</button>
</div>
</sc-if>

<sc-if value="{{ s4 }}">
<div style="position: absolute; inset: 30px 0; display: flex; flex-direction: column">
<p style="margin: 0; padding: 24px 28px 20px; font-size: 42px; line-height: 1.25; font-weight: 700">ఎవరు వినాలి?</p>
<button onClick="{{ toOne }}" style="{{ regOne }}"><svg viewBox="0 0 390 196" style="position: absolute; left: 0; top: 0; width: 390px; height: 196px" aria-hidden="true"><path d="{{ c1.hair }}" fill="#120A07"></path><path d="{{ c1.face }}" fill="#E59B3F" stroke="#120A07" stroke-width="2.4"></path><path d="{{ c1.white }}" fill="#FFF4DC" stroke="#120A07" stroke-width="2"></path><path d="{{ c1.pupil }}" fill="#120A07"></path><path d="{{ c1.ink }}" fill="#120A07"></path><path d="{{ c1.red }}" fill="#C3190F"></path><path d="{{ c1.gem }}" fill="#C3190F"></path></svg><span style="position: absolute; left: 28px; bottom: 16px; color: #120A07">కిరణ్</span></button>
<button onClick="{{ toHome }}" style="{{ regHome }}"><svg viewBox="0 0 390 216" style="position: absolute; left: 0; top: 0; width: 390px; height: 216px" aria-hidden="true"><path d="{{ c2.hair }}" fill="#120A07"></path><path d="{{ c2.crown }}" fill="#FFF4DC" stroke="#120A07" stroke-width="2"></path><path d="{{ c2.face }}" fill="#E59B3F" stroke="#120A07" stroke-width="2.4"></path><path d="{{ c2.white }}" fill="#FFF4DC" stroke="#120A07" stroke-width="2"></path><path d="{{ c2.pupil }}" fill="#120A07"></path><path d="{{ c2.ink }}" fill="#120A07"></path><path d="{{ c2.red }}" fill="#C3190F"></path><path d="{{ c2.gem }}" fill="#F6B40E"></path><path d="{{ c4.hair }}" fill="#120A07"></path><path d="{{ c4.crown }}" fill="#FFF4DC" stroke="#120A07" stroke-width="2"></path><path d="{{ c4.face }}" fill="#E59B3F" stroke="#120A07" stroke-width="2.4"></path><path d="{{ c4.white }}" fill="#FFF4DC" stroke="#120A07" stroke-width="2"></path><path d="{{ c4.pupil }}" fill="#120A07"></path><path d="{{ c4.ink }}" fill="#120A07"></path><path d="{{ c4.red }}" fill="#C3190F"></path><path d="{{ c4.gem }}" fill="#F6B40E"></path></svg><span style="position: absolute; left: 28px; bottom: 16px; color: #FFF4DC">ఇల్లు</span></button>
<button onClick="{{ toAll }}" style="{{ regAll }}"><svg viewBox="0 0 390 300" style="position: absolute; left: 0; top: 0; width: 390px; height: 300px" aria-hidden="true"><path d="{{ c3.hair }}" fill="#120A07"></path><path d="{{ c3.crown }}" fill="#C3190F" stroke="#120A07" stroke-width="1.4"></path><path d="{{ c3.face }}" fill="#E59B3F" stroke="#120A07" stroke-width="1.8"></path><path d="{{ c3.white }}" fill="#FFF4DC" stroke="#120A07" stroke-width="1.4"></path><path d="{{ c3.pupil }}" fill="#120A07"></path><path d="{{ c3.ink }}" fill="#120A07"></path><path d="{{ c3.red }}" fill="#C3190F"></path><path d="{{ c3.gem }}" fill="#1D2B7D"></path></svg><span style="position: absolute; left: 0; bottom: 0; padding: 8px 28px 10px; background: #F6B40E; border-top: 5px solid #120A07; border-right: 5px solid #120A07; color: #120A07">అందరూ</span></button>
</div>
</sc-if>

<sc-if value="{{ s5 }}">
<div tabindex="0" role="region" aria-label="మీ పటం" style="position: absolute; inset: 30px 0; overflow-y: auto; scrollbar-width: none">
<sc-for list="{{ rows }}" as="r" hint-placeholder-count="7">
<div style="position: relative">
<button aria-label="{{ r.name }}" onClick="{{ r.play }}" style="position: absolute; inset: 0; width: 100%; border: 0; background: none; cursor: pointer"></button>
<svg viewBox="{{ r.box }}" style="{{ r.look }}" aria-hidden="true">
<path d="{{ r.b.vine }}" fill="none" stroke="{{ r.g.vine }}" stroke-width="3.4"></path>
<path d="{{ r.b.leaves }}" fill="{{ r.g.leaf }}"></path>
<path d="{{ r.b.petals }}" fill="{{ r.g.petal }}" stroke="#120A07" stroke-width="1.3"></path>
<path d="{{ r.b.inner }}" fill="{{ r.g.inner }}" stroke="#120A07" stroke-width=".8"></path>
<path d="{{ r.b.heart }}" fill="{{ r.g.heart }}"></path>
<path d="{{ r.b.seed }}" fill="{{ r.g.seed }}"></path>
<path d="{{ r.b.dots }}" fill="{{ r.g.dot }}"></path>
</svg>
<p style="margin: 0; padding: 7px 28px 9px; font-size: 27px; line-height: 1.3; font-weight: 600">{{ r.name }}</p>
</div>
</sc-for>
<button aria-label="విను" onClick="{{ restart }}" style="display: block; width: 100%; height: 84px; border: 0; background: #120A07; color: #FFF4DC; font: 700 30px/1.3 'Anek Telugu', sans-serif; cursor: pointer">మళ్ళీ విను</button>
</div>
</sc-if>

<svg viewBox="0 0 390 30" style="position: absolute; left: 0; top: 0; width: 390px; height: 30px; background: #E59B3F; border-bottom: 3px solid #120A07; box-sizing: border-box" aria-hidden="true"><path d="{{ rod.a }}" fill="#C3190F" stroke="#120A07" stroke-width="1.4"></path><path d="{{ rod.b }}" fill="#FFF4DC"></path></svg>
<svg viewBox="0 0 390 30" style="position: absolute; left: 0; bottom: 0; width: 390px; height: 30px; background: #E59B3F; border-top: 3px solid #120A07; box-sizing: border-box" aria-hidden="true"><path d="{{ rod.a }}" fill="#C3190F" stroke="#120A07" stroke-width="1.4"></path><path d="{{ rod.b }}" fill="#FFF4DC"></path></svg>
</div>
` };

Screens.Painter.logic = class extends ScreenLogic {
constructor(props) { super(props); this.state = { s: Number(props.step ?? 0), p: 0, who: 'one', row: -1, lit: -1 }; }
say(text) { try { const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('te')); if (!v) return; const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
playRow(row, n) { clearInterval(this.rowId); let i = 0; this.setState({ row, lit: 0 }); this.rowId = setInterval(() => { i++; if (i >= n) { clearInterval(this.rowId); this.setState({ row: -1, lit: -1 }); } else this.setState({ lit: i }); }, 300); }
componentDidMount() { this.enter(this.state.s); }
componentDidUpdate(prev) { if (prev.step !== this.props.step && Number(this.props.step) !== this.state.s) this.go(Number(this.props.step), true); }
componentWillUnmount() { cancelAnimationFrame(this.raf); clearInterval(this.rowId); }
go(s, quiet) { this.live = true; clearInterval(this.rowId); this.say(['', 'కిరణ్ జింక కన్ను గీశాడు', 'వింటున్నాను', 'ఉంచాలా, మళ్ళీ చెప్తారా?', 'ఎవరు వినాలి?', 'మీ పటం'][s]); cancelAnimationFrame(this.raf); this.setState({ s, p: 0 }); if (!quiet && this.props.onStep) this.props.onStep(s); this.enter(s); }
enter(s) {
  if (this.props.still && !this.live) return this.setState({ p: s === 2 ? .7 : .45 });
  if (s !== 2 && s !== 3) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return this.setState({ p: 1 });
  const ms = s === 2 ? 7000 : 5200, t0 = performance.now();
  const tick = t => { const p = Math.min(1, (t - t0) / ms); this.setState({ p }); if (p < 1) this.raf = requestAnimationFrame(tick); else if (s === 2) this.go(3); };
  this.raf = requestAnimationFrame(tick);
}
renderVals() {
  const C = window.Cheriyal, { s, p, who } = this.state, now = C.voice(41, 5), G = C.ground;
  const reg = (h, bg) => `position: relative; flex: ${h}; min-height: 0; overflow: hidden; border: 0; border-top: 5px solid #120A07; background: ${bg}; font: 800 50px/1.2 'Anek Telugu', sans-serif; cursor: pointer; text-align: left; padding: 0`;
  const row = (name, seed, n, g, h) => ({ name, play: () => this.playRow(seed, n), g: G[g], b: C.border(C.voice(seed, n), 390, h, 1, this.state.row === seed ? this.state.lit : -1), box: `0 0 390 ${h}`, look: `display: block; width: 390px; height: ${h}px; background: ${G[g].bg}; border-top: 4px solid #120A07; border-bottom: 4px solid #120A07; box-sizing: border-box` });
  const many = []; for (let r = 0; r < 4; r++) for (let i = -1; i < 7; i++) many.push({ x: i * 68 + (r % 2 ? 34 : 0) + 24, y: 40 + r * 72, s: 62, k: 5 + (i + r + 9) % 3 * 2 });
  const pick = w => () => { this.setState({ who: w }); this.go(5); };
  return {
    s0: s === 0, s1: s === 1, s2: s === 2, s3: s === 3, s4: s === 4, s5: s === 5, paper: s === 1 || s === 2, tapLabel: s === 1 ? 'చెప్పండి' : 'ఆపు',
    shut: C.shut(195, 330, 322), sk: C.sketch(195, 226, 300), rod: C.rod(390, 27),
    b: s === 3 ? C.border(now, 390, 224, 1, p < 1 ? Math.floor(p * 5) : -1) : C.border(now, 390, 136, s === 2 ? p : 0),
    c1: C.crowd([{ x: 286, y: 108, s: 168, tache: 1 }]), c2: C.crowd([{ x: 338, y: 128, s: 116, k: 5, fan: .85 }]), c4: C.crowd([{ x: 246, y: 122, s: 138, k: 9 }, { x: 162, y: 166, s: 66, k: 3, fan: .5 }]), c3: C.crowd(many),
    regOne: reg(1, G.one.bg), regHome: reg(1, G.home.bg), regAll: reg(1.1, G.all.bg),
    rows: [row('జింక కన్ను', 41, 5, who, 118), row('చెట్టు ఆకులు', 7, 9, 'all', 84), row('కృష్ణుడి నీలం', 19, 4, 'home', 132), row('ఎరుపు నేల', 88, 7, 'all', 100), row('అంచు పూలు', 23, 11, 'one', 72), row('నెమలి మెడ', 64, 6, 'home', 108), row('కథ మొదలు', 131, 8, 'all', 92)],
    next: () => this.go(Math.min(5, s + 1)), again: () => this.go(2), restart: () => this.go(0), toOne: pick('one'), toHome: pick('home'), toAll: pick('all')
  };
}
};
