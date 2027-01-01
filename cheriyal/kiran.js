// What the learner gets back from the master. The learner’s phone loads it as its fourth tab.
Screens.Kiran = { template: `
<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #FFF4DC; color: #120A07; font-family: 'Anek Telugu', sans-serif">
<svg viewBox="{{ eyeBox }}" style="{{ eyeLook }}" role="img" aria-label="Kiran’s deer eye, with the master’s shape under it" onPointerDown="{{ pen }}" onPointerMove="{{ move }}" onPointerUp="{{ off }}" onPointerLeave="{{ off }}">
<path d="{{ eye.rim }}" fill="#F6B40E"></path>
<path d="{{ mine }}" fill="none" stroke="#120A07" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="{{ sk.top }}" fill="none" stroke="#120A07" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="{{ sk.low }}" fill="none" stroke="#120A07" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="{{ sk.ring }}" fill="none" stroke="#120A07" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="{{ sk.pupil }}" fill="#120A07"></path>
</svg>
<div style="{{ bandLook }}">
<svg viewBox="0 0 390 142" style="display: block; width: 390px; height: 142px" aria-hidden="true">
<path d="{{ b.vine }}" fill="none" stroke="#120A07" stroke-width="4"></path>
<path d="{{ b.leaves }}" fill="#1E6B3C"></path>
<path d="{{ b.petals }}" fill="#C3190F" stroke="#120A07" stroke-width="1.6"></path>
<path d="{{ b.inner }}" fill="#F6B40E" stroke="#120A07" stroke-width="1"></path>
<path d="{{ b.heart }}" fill="#120A07"></path>
<path d="{{ b.seed }}" fill="#FFF4DC"></path>
<path d="{{ b.dots }}" fill="#C3190F"></path>
</svg>
<div style="position: absolute; inset: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr))">
<sc-for list="{{ breaths }}" as="x" hint-placeholder-count="5"><button aria-label="{{ x.label }}" onClick="{{ x.play }}" style="border: 0; background: none; cursor: pointer"></button></sc-for>
</div>
</div>
<div style="{{ textLook }}">
<div>
<h1 style="margin: 0; font-size: 45px; line-height: .98; font-weight: 800; font-stretch: 75%; letter-spacing: -.02em">{{ title }}</h1>
<p style="margin: 10px 0 0; font-size: 19px; line-height: 1.35">{{ hint }}</p>
</div>
<button onClick="{{ act }}" style="height: 62px; border: 4px solid #120A07; border-radius: 22px; background: #C3190F; color: #FFF4DC; box-shadow: 0 8px 0 #120A07; margin-bottom: 8px; font: 800 26px/1.2 'Anek Telugu', sans-serif; cursor: pointer">{{ word }}</button>
</div>
<svg viewBox="0 0 390 30" style="position: absolute; left: 0; top: 0; width: 390px; height: 30px; background: #E59B3F; border-bottom: 3px solid #120A07; box-sizing: border-box" aria-hidden="true"><path d="{{ rod.a }}" fill="#C3190F" stroke="#120A07" stroke-width="1.4"></path><path d="{{ rod.b }}" fill="#FFF4DC"></path></svg>
<svg viewBox="0 0 390 30" style="position: absolute; left: 0; bottom: 0; width: 390px; height: 30px; background: #E59B3F; border-top: 3px solid #120A07; box-sizing: border-box" aria-hidden="true"><path d="{{ rod.a }}" fill="#C3190F" stroke="#120A07" stroke-width="1.4"></path><path d="{{ rod.b }}" fill="#FFF4DC"></path></svg>
</div>
` };

Screens.Kiran.logic = class extends ScreenLogic {
constructor(props) { super(props); this.state = { lit: -1, mode: 'heard', pts: [] }; }
point(e) { const s = e.currentTarget, m = s.getScreenCTM(), p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(m.inverse()); return Math.round(q.x * 10) / 10 + ' ' + Math.round(q.y * 10) / 10; }
componentWillUnmount() { clearInterval(this.id); }
play(i) { clearInterval(this.id); this.setState({ lit: i }); this.id = setTimeout(() => this.setState({ lit: -1 }), 1400); }
renderVals() {
  const C = window.Cheriyal, { lit, mode, pts } = this.state, drawing = mode === 'draw', none = { top: '', low: '', ring: '', pupil: '' };
  const n = this.props.nav, top = n ? 344 : 420;
  return { eyeBox: n ? '0 40 390 314' : '0 0 390 390', eyeLook: `position: absolute; left: 0; top: 30px; width: 390px; height: ${n ? 314 : 390}px; touch-action: ${drawing ? 'none' : 'auto'}; cursor: ${drawing ? 'crosshair' : 'default'}`,
    mine: mode === 'heard' ? '' : pts.join(''), title: drawing ? 'Draw over the yellow' : mode === 'sent' ? 'Sent to Master Ramulu' : 'Master Ramulu answered you', word: drawing ? (pts.length ? 'Send it to him' : 'Never mind') : 'Draw it again',
    act: () => this.setState(drawing ? { mode: pts.length ? 'sent' : 'heard' } : { mode: 'draw', pts: [], lit: -1 }),
    pen: e => { if (!drawing) return; this.ink = true; e.currentTarget.setPointerCapture?.(e.pointerId); const p = this.point(e); this.setState({ pts: [...pts, 'M' + p + 'L' + p] }); },
    move: e => { if (!drawing || !this.ink) return; const p = this.point(e); this.setState(s => ({ pts: [...s.pts, 'L' + p] })); }, off: () => { this.ink = false; }, bandLook: `position: absolute; left: 0; top: ${top}px; width: 390px; height: 150px; background: #FFF4DC; border-top: 4px solid #120A07; border-bottom: 4px solid #120A07; box-sizing: border-box`, textLook: `position: absolute; left: 0; right: 0; top: ${top + 150}px; bottom: ${n ? 82 : 30}px; padding: 24px 28px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between`,
    eye: C.eye(195, 196, 318), sk: mode === 'heard' ? C.sketch(195, 196, 300) : none, rod: C.rod(390, 27), b: C.border(C.voice(41, 5), 390, 142, 1, lit),
    hint: drawing ? 'Use your finger. Keep the line in one go.' : mode === 'sent' ? 'His phone will say it’s from you.' : lit < 0 ? 'Tap a flower to hear that breath.' : `Playing breath ${lit + 1} of 5.`,
    breaths: [0, 1, 2, 3, 4].map(i => ({ label: `Hear breath ${i + 1}`, play: () => this.play(i) })) };
}
};
