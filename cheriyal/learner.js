// The learner’s phone: path, lesson, lesson done, quests, league, master.
Screens.Learner = { template: `
<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #FFF4DC; color: #120A07; font-family: 'Anek Telugu', sans-serif">

<sc-if value="{{ learn }}" hint-placeholder-val="{{ true }}">
<div style="position: absolute; inset: 0">
<div style="position: absolute; left: 0; top: 30px; width: 390px; height: 146px; box-sizing: border-box; padding: 20px 24px 0 28px; background: #C3190F; color: #FFF4DC; border-bottom: 5px solid #120A07; display: flex; justify-content: space-between; gap: 14px">
<div style="width: 236px"><p style="margin: 0; font-size: 20px; line-height: 1.2; font-weight: 600">Unit 2</p><h1 style="margin: 4px 0 0; font-size: 41px; line-height: .92; font-weight: 800; font-stretch: 75%; letter-spacing: -.02em">Sacred animals and folklore</h1></div>
<div style="display: flex; flex-direction: column; gap: 8px; font-size: 25px; line-height: 1; font-weight: 800">
<span aria-label="7 days in a row" style="display: flex; align-items: center; gap: 8px"><svg viewBox="0 0 40 40" style="width: 38px; height: 38px" aria-hidden="true"><path d="{{ day.petals }}" fill="#F6B40E" stroke="#120A07" stroke-width="1.4"></path><path d="{{ day.heart }}" fill="#FFF4DC" stroke="#120A07" stroke-width="1.4"></path></svg>{{ days }}</span>
<span aria-label="petals collected" style="display: flex; align-items: center; gap: 8px"><svg viewBox="0 0 40 40" style="width: 38px; height: 38px" aria-hidden="true"><path d="{{ onePetal }}" fill="#FFF4DC" stroke="#120A07" stroke-width="1.8"></path></svg>{{ petals }}</span>
</div>
</div>
<svg viewBox="0 0 390 590" style="position: absolute; left: 0; top: 176px; width: 390px; height: 590px" aria-hidden="true">
<path d="{{ way.vine }}" fill="none" stroke="#120A07" stroke-width="7" stroke-linecap="round"></path>
<path d="{{ way.leaves }}" fill="#1E6B3C"></path>
<path d="{{ way.shade }}" fill="#120A07"></path>
<path d="{{ way.shut }}" fill="#EBD8A8" stroke="#120A07" stroke-width="4"></path>
<path d="{{ way.bud }}" fill="#FFF4DC" stroke="#120A07" stroke-width="3"></path>
<path d="{{ way.petals }}" fill="#C3190F" stroke="#120A07" stroke-width="2"></path>
<path d="{{ way.inner }}" fill="#F6B40E" stroke="#120A07" stroke-width="1.3"></path>
<path d="{{ way.heart }}" fill="#FFF4DC" stroke="#120A07" stroke-width="1.6"></path>
<path d="{{ way.now }}" fill="#F6B40E" stroke="#120A07" stroke-width="5"></path>
<path d="{{ e.rim }}" fill="#120A07"></path><path d="{{ e.white }}" fill="#FFF4DC"></path><path d="{{ e.iris }}" fill="#120A07"></path><path d="{{ e.lash }}" fill="#120A07"></path>
<path d="{{ d.antler }}" fill="#120A07"></path><path d="{{ d.ear }}" fill="#E59B3F" stroke="#120A07" stroke-width="3"></path><path d="{{ d.inner }}" fill="#C3190F"></path><path d="{{ d.body }}" fill="#E59B3F" stroke="#120A07" stroke-width="3"></path><path d="{{ d.face }}" fill="#E59B3F" stroke="#120A07" stroke-width="3"></path><path d="{{ d.red }}" fill="#C3190F" stroke="#120A07" stroke-width="1.6"></path><path d="{{ d.spot }}" fill="#FFF4DC"></path><path d="{{ d.fur }}" fill="#FFF4DC"></path><path d="{{ d.white }}" fill="#FFF4DC" stroke="#120A07" stroke-width="2.4"></path><path d="{{ d.pupil }}" fill="#120A07"></path><path d="{{ d.ink }}" fill="#120A07"></path><path d="{{ d.smile }}" fill="none" stroke="#120A07" stroke-width="4" stroke-linecap="round"></path>
</svg>
<button aria-label="Khadi prep, finished. Do it again" onClick="{{ start }}" style="position: absolute; left: 53px; top: 180px; width: 104px; height: 104px; border: 0; background: none; cursor: pointer"></button><button aria-label="Folktale deer, finished. Do it again" onClick="{{ start }}" style="position: absolute; left: 229px; top: 260px; width: 104px; height: 104px; border: 0; background: none; cursor: pointer"></button><button aria-label="The deer’s eye" onClick="{{ start }}" style="position: absolute; left: 66px; top: 374px; width: 132px; height: 136px; border: 0; background: none; cursor: pointer"></button><button aria-label="Crimson wash, locked" onClick="{{ tapWash }}" style="position: absolute; left: 248px; top: 562px; width: 88px; height: 92px; border: 0; background: none; cursor: pointer"></button><button aria-label="Unit 2 test, locked" onClick="{{ tapTest }}" style="position: absolute; left: 152px; top: 678px; width: 88px; height: 84px; border: 0; background: none; cursor: pointer"></button>
<p style="position: absolute; left: 164px; top: 206px; width: 110px; margin: 0; font-size: 19px; line-height: 1.15; font-weight: 600">Khadi prep</p>
<p style="position: absolute; left: 124px; top: 292px; width: 98px; margin: 0; text-align: right; font-size: 19px; line-height: 1.15; font-weight: 600">Folktale deer</p>
<p style="position: absolute; left: 214px; top: 401px; width: 160px; margin: 0; font-size: 29px; line-height: .95; font-weight: 800; font-stretch: 75%">The deer’s eye</p>
<button onClick="{{ start }}" onPointerDown="{{ press }}" onPointerUp="{{ lift }}" onPointerLeave="{{ lift }}" style="{{ startKey }}">{{ startWord }}</button>
<p style="position: absolute; left: 146px; top: 588px; width: 92px; margin: 0; text-align: right; font-size: 19px; line-height: 1.15; font-weight: 600">{{ wash }}</p>
<p style="position: absolute; left: 248px; top: 698px; width: 126px; margin: 0; font-size: 19px; line-height: 1.15; font-weight: 600">{{ test }}</p>
</div>
</sc-if>

<sc-if value="{{ lesson }}">
<div style="position: absolute; inset: 30px 0 0; box-sizing: border-box; padding: 18px 24px 0; display: flex; flex-direction: column">
<div style="display: flex; align-items: center; gap: 10px"><button aria-label="Leave the lesson" onClick="{{ toLearn }}" style="width: 44px; height: 44px; margin-left: -10px; padding: 0; border: 0; background: none; cursor: pointer"><svg viewBox="0 0 44 44" style="display: block" aria-hidden="true"><path d="{{ cross }}" fill="#120A07"></path></svg></button>
<svg viewBox="0 0 290 30" style="flex: 1; height: 30px" role="img" aria-label="Question 6 of 9"><path d="{{ barAll }}" fill="#EBD8A8" stroke="#120A07" stroke-width="2"></path><path d="{{ barOn }}" fill="#C3190F" stroke="#120A07" stroke-width="2"></path></svg></div>
<h1 style="margin: 16px 0 0; font-size: 47px; line-height: .92; font-weight: 800; font-stretch: 75%; letter-spacing: -.02em">Which one makes Krishna’s blue?</h1>
<button aria-label="Hear Master Ramulu’s hint" onClick="{{ hear }}" style="position: relative; margin: 18px 0 0; height: 58px; padding: 0; overflow: hidden; border: 4px solid #120A07; border-radius: 22px; background: #1D2B7D; cursor: pointer"><sc-if value="{{ heard }}"><span style="color: #FFF4DC; font: 700 23px/1.2 'Anek Telugu', sans-serif">“It grows in a field.”</span></sc-if><sc-if value="{{ unheard }}"><svg viewBox="0 0 334 50" style="display: block; width: 334px; height: 50px" aria-hidden="true"><path d="{{ hint.vine }}" fill="none" stroke="#FFF4DC" stroke-width="2.6"></path><path d="{{ hint.leaves }}" fill="#F6B40E"></path><path d="{{ hint.petals }}" fill="#FFF4DC" stroke="#120A07" stroke-width="1"></path><path d="{{ hint.inner }}" fill="#C3190F"></path></svg></sc-if></button>
<div style="margin-top: 18px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 12px">
<sc-for list="{{ cards }}" as="c" hint-placeholder-count="4">
<button aria-pressed="{{ c.on }}" onClick="{{ c.pick }}" style="{{ c.look }}"><svg viewBox="0 0 160 92" style="display: block; width: 100%; height: 92px" aria-hidden="true"><path d="{{ c.a }}" fill="{{ c.fa }}" stroke="#120A07" stroke-width="2.6" stroke-linejoin="round"></path><path d="{{ c.b }}" fill="{{ c.fb }}" stroke="#120A07" stroke-width="2.2" stroke-linejoin="round"></path><path d="{{ c.k }}" fill="none" stroke="#120A07" stroke-width="3" stroke-linecap="round"></path></svg><span>{{ c.name }}</span></button>
</sc-for>
</div>
</div>
<div style="{{ foot }}">
<sc-if value="{{ told }}"><div style="display: flex; gap: 12px; align-items: center; margin-bottom: 14px">
<svg viewBox="0 0 96 88" style="flex: none; width: 96px; height: 88px; margin-top: -8px" aria-hidden="true"><path d="{{ m.antler }}" fill="#120A07"></path><path d="{{ m.ear }}" fill="#E59B3F" stroke="#120A07" stroke-width="2.4"></path><path d="{{ m.inner }}" fill="#C3190F"></path><path d="{{ m.face }}" fill="#E59B3F" stroke="#120A07" stroke-width="2.6"></path><path d="{{ m.spot }}" fill="#FFF4DC"></path><path d="{{ m.white }}" fill="#FFF4DC" stroke="#120A07" stroke-width="2"></path><path d="{{ m.pupil }}" fill="#120A07"></path><path d="{{ m.ink }}" fill="#120A07"></path><path d="{{ m.smile }}" fill="none" stroke="#120A07" stroke-width="3" stroke-linecap="round"></path></svg>
<p style="margin: 0; font-size: 20px; line-height: 1.22; font-weight: 600"><b style="display: block; font-size: 30px; line-height: 1; font-weight: 800; font-stretch: 75%; margin-bottom: 4px">{{ verdict }}</b>{{ why }}</p>
</div></sc-if>
<button disabled="{{ idle }}" onClick="{{ check }}" onPointerDown="{{ press }}" onPointerUp="{{ lift }}" onPointerLeave="{{ lift }}" style="{{ checkKey }}">{{ checkWord }}</button>
</div>
</sc-if>

<sc-if value="{{ done }}">
<div style="position: absolute; inset: 0; background: #F6B40E">
<svg viewBox="0 0 390 500" style="position: absolute; left: 0; top: 0; width: 390px; height: 500px" aria-hidden="true">
<path d="{{ big.petals }}" fill="#C3190F" stroke="#120A07" stroke-width="4"></path><path d="{{ big.inner }}" fill="#FFF4DC" stroke="#120A07" stroke-width="3"></path><path d="{{ big.disc }}" fill="#1D2B7D" stroke="#120A07" stroke-width="5"></path>
<path d="{{ h.antler }}" fill="#120A07"></path><path d="{{ h.ear }}" fill="#E59B3F" stroke="#120A07" stroke-width="3"></path><path d="{{ h.inner }}" fill="#C3190F"></path><path d="{{ h.face }}" fill="#E59B3F" stroke="#120A07" stroke-width="3.4"></path><path d="{{ h.spot }}" fill="#FFF4DC"></path><path d="{{ h.ink }}" fill="#120A07"></path><path d="{{ h.smile }}" fill="none" stroke="#120A07" stroke-width="5" stroke-linecap="round"></path>
</svg>
<div style="position: absolute; left: 0; right: 0; top: 490px; bottom: 0; box-sizing: border-box; padding: 24px 24px 34px; background: #FFF4DC; border-top: 5px solid #120A07; display: flex; flex-direction: column; justify-content: space-between">
<div><h1 style="margin: 0; font-size: 66px; line-height: .86; font-weight: 800; font-stretch: 75%; letter-spacing: -.03em">Lesson done</h1><p style="margin: 10px 0 0; font-size: 21px; line-height: 1.3; font-weight: 500">9 petals. Your border is 7 days long.</p></div>
<svg viewBox="0 0 390 74" style="display: block; width: 390px; height: 74px; margin: 0 -24px; background: #120A07" role="img" aria-label="Seven flowers, one for each day"><path d="{{ week.vine }}" fill="none" stroke="#FFF4DC" stroke-width="3"></path><path d="{{ week.leaves }}" fill="#2C8A50"></path><path d="{{ week.petals }}" fill="#F6B40E" stroke="#120A07" stroke-width="1.2"></path><path d="{{ week.inner }}" fill="#C3190F"></path><path d="{{ week.heart }}" fill="#FFF4DC"></path></svg>
<button onClick="{{ finish }}" onPointerDown="{{ press }}" onPointerUp="{{ lift }}" onPointerLeave="{{ lift }}" style="{{ goKey }}">Carry on</button>
</div>
</div>
</sc-if>

<sc-if value="{{ quests }}">
<div style="position: absolute; inset: 30px 0 78px; background: #1D2B7D; color: #FFF4DC">
<svg viewBox="0 0 390 286" style="position: absolute; left: 0; top: 0; width: 390px; height: 286px" role="img" aria-label="22 of 30 days"><path d="{{ month.off }}" fill="#33429C" stroke="#120A07" stroke-width="2"></path><path d="{{ month.on }}" fill="#F6B40E" stroke="#120A07" stroke-width="2"></path></svg>
<div style="position: absolute; left: 24px; top: 30px; width: 166px"><h1 style="margin: 0; font-size: 50px; line-height: .88; font-weight: 800; font-stretch: 75%; letter-spacing: -.02em">Scroll marathon</h1><p style="margin: 14px 0 0; font-size: 20px; line-height: 1.3">Practise on 30 days this month.</p></div>
<p style="position: absolute; left: 240px; top: 121px; width: 88px; margin: 0; text-align: center; font-size: 44px; line-height: 1; font-weight: 800; font-stretch: 75%">22</p>
<div style="position: absolute; left: 0; right: 0; top: 286px; bottom: 0; background: #FFF4DC; color: #120A07; border-top: 5px solid #120A07">
<sc-for list="{{ tasks }}" as="t" hint-placeholder-count="3">
<div style="height: 148px; box-sizing: border-box; padding: 0 24px 0 16px; border-bottom: {{ t.rule }} solid #120A07; display: flex; align-items: center; gap: 14px">
<svg viewBox="0 0 108 108" style="flex: none; width: 108px; height: 108px" aria-hidden="true"><path d="{{ t.off }}" fill="#EBD8A8" stroke="#120A07" stroke-width="2"></path><path d="{{ t.on }}" fill="#C3190F" stroke="#120A07" stroke-width="2"></path><path d="{{ t.mid }}" fill="#F6B40E" stroke="#120A07" stroke-width="2"></path></svg>
<div><p style="margin: 0; font-size: 29px; line-height: .98; font-weight: 800; font-stretch: 75%">{{ t.name }}</p><p style="margin: 5px 0 9px; font-size: 18px; line-height: 1.25">{{ t.left }}</p><button onClick="{{ t.go }}" style="{{ t.key }}">{{ t.word }}</button></div>
</div>
</sc-for>
</div>
</div>
</sc-if>

<sc-if value="{{ league }}">
<div style="position: absolute; inset: 30px 0 78px; background: #C3190F">
<svg viewBox="0 0 390 172" style="position: absolute; left: 0; top: 0; width: 390px; height: 172px" aria-hidden="true"><path d="{{ crown.a }}" fill="#F6B40E" stroke="#120A07" stroke-width="3"></path><path d="{{ crown.b }}" fill="#FFF4DC" stroke="#120A07" stroke-width="2.4"></path></svg>
<h1 style="position: absolute; left: 24px; top: 30px; width: 200px; margin: 0; color: #FFF4DC; font-size: 66px; line-height: .84; font-weight: 800; font-stretch: 75%; letter-spacing: -.03em">Ruby league</h1>
<div style="position: absolute; left: 0; right: 0; top: 166px; bottom: 0; background: #FFF4DC; border-top: 5px solid #120A07">
<sc-for list="{{ ranks }}" as="r" hint-placeholder-count="6">
<div style="{{ r.look }}">
<svg viewBox="0 0 390 42" style="position: absolute; left: 0; bottom: 0; width: 390px; height: 42px" aria-hidden="true"><path d="{{ r.b.vine }}" fill="none" stroke="#120A07" stroke-width="2.4"></path><path d="{{ r.b.leaves }}" fill="#1E6B3C"></path><path d="{{ r.b.petals }}" fill="#C3190F" stroke="#120A07" stroke-width="1"></path><path d="{{ r.b.inner }}" fill="#FFF4DC"></path><path d="{{ r.b.heart }}" fill="#120A07"></path></svg>
<p style="margin: 0; display: flex; justify-content: space-between; font-size: 23px; line-height: 1.2; font-weight: 700"><span>{{ r.n }}. {{ r.name }}</span><span>{{ r.score }}</span></p>
</div>
</sc-for>
</div>
</div>
</sc-if>

<sc-if value="{{ master }}"><div style="position: absolute; inset: 0"><dc-import name="Kiran" nav="{{ yes }}" hint-size="390px,844px"></dc-import></div></sc-if>

<sc-if value="{{ tabs }}">
<nav aria-label="Main" style="position: absolute; left: 0; right: 0; bottom: 0; height: 83px; box-sizing: border-box; border-top: 5px solid #120A07; background: #FFF4DC; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr))">
<sc-for list="{{ nav }}" as="n" hint-placeholder-count="4">
<button aria-current="{{ n.on }}" onClick="{{ n.go }}" style="{{ n.look }}"><svg viewBox="0 0 60 44" style="display: block; width: 60px; height: 44px; margin: 0 auto" aria-hidden="true"><path d="{{ n.a }}" fill="{{ n.fa }}" stroke="#120A07" stroke-width="2"></path><path d="{{ n.b }}" fill="{{ n.fb }}" stroke="#120A07" stroke-width="1.6"></path><path d="{{ n.c }}" fill="#120A07"></path></svg>{{ n.name }}</button>
</sc-for>
</nav>
</sc-if>
<sc-if value="{{ rodOn }}"><svg viewBox="0 0 390 30" style="position: absolute; left: 0; top: 0; width: 390px; height: 30px; background: #E59B3F; border-bottom: 3px solid #120A07; box-sizing: border-box" aria-hidden="true"><path d="{{ rod.a }}" fill="#C3190F" stroke="#120A07" stroke-width="1.4"></path><path d="{{ rod.b }}" fill="#FFF4DC"></path></svg></sc-if>
</div>
` };

Screens.Learner.logic = class extends ScreenLogic {
constructor(props) { super(props); const s = props.screen ?? 'learn'; this.state = { at: s === 'right' ? 'lesson' : s, pick: s === 'right' ? 0 : -1, told: s === 'right', down: false, bloomed: false, lock: '', beat: -1, heard: false, got: false }; }
componentWillUnmount() { clearInterval(this.beatId); }
hear() { clearInterval(this.beatId); if (this.state.heard) return this.setState({ heard: false }); let i = 0; this.setState({ beat: 0 }); this.beatId = setInterval(() => { i++; if (i > 7) { clearInterval(this.beatId); this.setState({ beat: -1, heard: true }); } else this.setState({ beat: i }); }, 260); }
componentDidUpdate(prev) { if (prev.screen !== this.props.screen) this.setState({ at: this.props.screen === 'right' ? 'lesson' : this.props.screen, pick: this.props.screen === 'right' ? 0 : -1, told: this.props.screen === 'right' }); }
renderVals() {
  const C = window.Cheriyal, P = Math.PI, { at, pick, told, down, bloomed, lock, beat, heard, got } = this.state, go = a => () => this.setState({ at: a, pick: -1, told: false, down: false, lock: '', heard: false });
  const key = (bg, fg, pos) => `border: 4px solid #120A07; border-radius: 22px; background: ${bg}; color: ${fg}; box-shadow: 0 ${down ? 2 : 8}px 0 #120A07; transform: translateY(${down ? 6 : 0}px); font: 800 28px/1.1 'Anek Telugu', sans-serif; cursor: pointer; ${pos}`;
  const fl = (x, y, R, k) => { const o = { petals: '', inner: '', heart: '', seed: '' }; C.flower(o, x, y, R, k, -P / 2); return o; };
  const ring = (x, y, R, k, n, len, wid) => { const o = { on: '', off: '' }; for (let i = 0; i < k; i++) { const a = -P / 2 + i / k * 2 * P; o[i < n ? 'on' : 'off'] += C.almond(x + Math.cos(a) * R, y + Math.sin(a) * R, len, wid, a); } return o; };
  const fan = (x, y, k, R, len, wid, sp) => { let d = ''; for (let i = 0; i < k; i++) { const a = -P / 2 + (i / (k - 1) - .5) * 2 * sp; d += C.almond(x + Math.cos(a) * R, y + Math.sin(a) * R, len, wid, a); } return d; };
  const out = {};
  if (at === 'learn') {
    const pts = [[195, -30], [105, 56], [281, 136], [132, 264], [292, 430], [196, 546], [195, 640]], way = { vine: `M${pts[0]}`, leaves: '', petals: '', inner: '', heart: '', shut: '', bud: '', now: '', shade: '' };
    for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], m = (a[1] + b[1]) / 2; way.vine += `C${a[0]} ${m} ${b[0]} ${m} ${b[0]} ${b[1]}`;
      [.32, .5, .68].forEach((t, j) => { if (j === 1 && i < 3) return; const u = 1 - t, x = u * u * u * a[0] + 3 * u * u * t * a[0] + 3 * u * t * t * b[0] + t * t * t * b[0], y = u * u * u * a[1] + 3 * u * u * t * m + 3 * u * t * t * m + t * t * t * b[1], n = (j % 2 ? 1 : -1) * P / 2 + (b[0] > a[0] ? .5 : -.5); way.leaves += C.almond(x + Math.cos(n) * 17, y + Math.sin(n) * 17, 32, 14, n); }); }
    [[105, 56, 8], [281, 136, 11]].concat(bloomed ? [[132, 264, 9]] : []).forEach(([x, y, k], i) => { const o = fl(x, y, i === 2 ? 66 : 49, k); way.petals += o.petals; way.inner += o.inner; way.heart += o.heart; });
    if (!bloomed) { way.shade += C.dot(132, 274, 65); way.now = C.dot(132, 264, 62); }
    way.shade += C.dot(292, 437, 41) + C.dot(196, 553, 41); way.shut = C.dot(292, 430, 39) + C.dot(196, 546, 39);
    way.bud = C.almond(283, 434, 40, 14, P / 2 + .4) + C.almond(301, 434, 40, 14, P / 2 - .4) + C.almond(292, 430, 50, 21, P / 2) + fan(196, 562, 5, 24, 26, 12, 1.0);
    Object.assign(out, { way, e: bloomed ? { rim: '', white: '', iris: '', lash: '' } : C.eye(132, 270, 92), d: C.deer(72, 488, 104, bloomed ? 'happy' : 'open'), day: fl(20, 20, 19, 8), onePetal: C.almond(20, 20, 34, 18, -P / 4), startKey: key('#C3190F', '#FFF4DC', 'position: absolute; left: 214px; top: 440px; width: 146px; height: 58px') });
  }
  if (at === 'lesson') {
    const leaves = [-1, 1].map(d => [0, 1, 2, 3].map(i => C.almond(80 + d * 18, 74 - i * 17, 34, 14, d > 0 ? -.6 : P + .6)).join('')).join('') + C.almond(80, 12, 26, 12, P / 2);
    const cards = [['Indigo leaves', leaves, '#1D2B7D', '', '#fff', 'M80 88V22'], ['Tube cobalt', 'M58 26H102L110 84H50Z', '#FFF4DC', 'M66 8H94V26H66ZM56 44H104L107 66H53Z', '#3B6FE0', ''], ['Lapis stone', 'M40 62L58 26L98 16L124 44L112 78L62 84Z', '#2C49B8', C.almond(78, 48, 34, 9, .5) + C.almond(98, 62, 22, 7, -.6), '#F6B40E', ''], ['Lampblack', 'M34 52H126C124 76 104 86 80 86S36 76 34 52Z', '#E59B3F', C.almond(80, 32, 44, 20, P / 2), '#F6B40E', 'M80 52V44']]
      .map(([name, a, fa, b, fb, k], i) => ({ name, a, fa, b, fb, k, on: pick === i ? 'true' : 'false', pick: () => this.setState({ pick: i, told: false }), look: `padding: 10px 4px 10px; border: 4px solid #120A07; border-radius: 22px; background: ${pick !== i ? '#FFFDF6' : told && i ? '#F4B6A8' : told ? '#BFE0B4' : '#F6B40E'}; color: #120A07; box-shadow: 0 6px 0 #120A07; font: 700 20px/1.2 'Anek Telugu', sans-serif; cursor: pointer` }));
    const bar = n => Array.from({ length: n }, (_, i) => C.almond(17 + i * 32, 15, 29, 17)).join('');
    Object.assign(out, { cards, barAll: bar(9), barOn: bar(told && !pick ? 6 : 5), hint: C.border(C.voice(19, 8), 334, 50, 1, beat), heard, unheard: !heard, cross: C.almond(22, 22, 32, 8, P / 4) + C.almond(22, 22, 32, 8, -P / 4), hear: () => this.hear(), idle: pick < 0,
      verdict: pick === 0 ? 'Yes, indigo.' : 'Not that one.', why: ['The leaves are fermented, then bound with tree gum.', 'That blue is made in a factory.', 'A real blue, but it comes from stone.', 'Lamp soot is where the black comes from.'][Math.max(0, pick)],
      m: C.deer(48, 54, 66, pick === 0 ? 'happy' : 'sad'), checkWord: !told ? 'Check' : pick === 0 ? 'Next' : 'Try again', check: () => !told ? this.setState({ told: true }) : pick === 0 ? this.setState({ at: 'done', down: false }) : this.setState({ told: false, pick: -1 }),
      foot: `position: absolute; left: 0; right: 0; bottom: 0; box-sizing: border-box; padding: 18px 24px 30px; background: ${!told ? '#FFF4DC' : pick === 0 ? '#BFE0B4' : '#F4B6A8'}; border-top: ${told ? 5 : 0}px solid #120A07`,
      checkKey: key(pick < 0 ? '#EBD8A8' : told && pick ? '#120A07' : '#C3190F', pick < 0 ? '#5B4A2A' : '#FFF4DC', 'display: block; width: 100%; height: 62px') });
  }
  if (at === 'done') { const o = { petals: '', inner: '' }; for (let i = 0; i < 9; i++) { const a = -P / 2 + i / 9 * 2 * P, b = a + P / 9; o.petals += C.almond(195 + Math.cos(a) * 196, 262 + Math.sin(a) * 196, 230, 128, a); o.inner += C.almond(195 + Math.cos(b) * 150, 262 + Math.sin(b) * 150, 130, 62, b); }
    Object.assign(out, { big: { ...o, disc: C.dot(195, 262, 112) }, h: C.deer(195, 276, 142, 'happy'), week: C.border(C.voice(52, 7), 390, 74), goKey: key('#C3190F', '#FFF4DC', 'display: block; width: 100%; height: 62px') }); }
  if (at === 'quests') Object.assign(out, { month: ring(284, 142, 68, 30, 22, 52, 14), tasks: [['Finish 2 lessons', got ? '10 petals collected.' : 'Both done.', 2, 2, got ? 'Collected' : 'Collect 10', () => this.setState({ got: true })], ['Score 90% on pigments', 'One lesson to go.', 9, 6, 'Practise', go('lesson')], ['Paint for 10 minutes', '4 minutes left.', 10, 6, 'Paint', go('master')]].map(([name, left, k, n, word, act], i) => ({ name, left, word, go: act, key: `min-width: 116px; height: 44px; padding: 0 16px; border: 4px solid #120A07; border-radius: 16px; background: ${i ? '#F6B40E' : got ? '#EBD8A8' : '#C3190F'}; color: ${i || got ? '#120A07' : '#FFF4DC'}; box-shadow: 0 ${!i && got ? 0 : 5}px 0 #120A07; font: 800 19px/1.1 'Anek Telugu', sans-serif; cursor: pointer`, ...ring(54, 54, 31, k === 2 ? 8 : k, k === 2 ? 8 : n, 40, k === 2 ? 20 : 17), mid: C.dot(54, 54, 11), rule: name[0] === 'P' ? '0px' : '5px' })) });
  if (at === 'league') Object.assign(out, { crown: { a: fan(286, 178, 7, 86, 78, 34, 1.12), b: fan(286, 178, 7, 84, 28, 12, 1.12) }, ranks: [['Arjun K.', 1420], ['Priya S.', 1280], ['Devika R.', 1150], ['Vikram N.', 980], ['You', bloomed ? 929 : 920], ['Meera P.', 870]].map(([name, score], i) => { const w = Math.round(390 * score / 1420), n = Math.round(score / 118); return { n: i + 1, name, score: (name === 'You' ? score + (got ? 10 : 0) : score).toLocaleString('en-IN'), b: (() => { const b = C.border(C.voice(300 + i * 7, n), w, 42); return b; })(), look: `position: relative; height: 94px; box-sizing: border-box; padding: 13px 24px 0; border-bottom: ${i === 2 ? 5 : 2}px solid #120A07; background: ${name === 'You' ? '#F6B40E' : i < 3 ? '#FFFDF6' : '#FFF4DC'}` }; }) });
  const f0 = fl(30, 22, 20, 8), head = C.crowd([{ x: 30, y: 24, s: 42 }]), ey = C.eye(30, 24, 48);
  const nav = [['learn', 'Learn', ey.rim, '#120A07', ey.white, '#FFF4DC', ey.iris], ['quests', 'Quests', f0.petals, '#C3190F', f0.heart, '#FFF4DC', ''], ['league', 'League', fan(30, 44, 5, 24, 27, 13, 1.05), '#F6B40E', '', '#fff', ''], ['master', 'Master', head.face, '#E59B3F', head.white, '#FFF4DC', head.pupil + head.ink]]
    .map(([id, name, a, fa, b, fb, c]) => ({ name, a, fa, b, fb, c, on: at === id ? 'page' : 'false', go: go(id), look: `border: 0; padding: 2px 0 0; background: ${at === id ? (id === 'league' ? '#FFF4DC' : '#F6B40E') : 'none'}; box-shadow: ${at === id && id === 'league' ? 'inset 0 6px 0 #C3190F' : 'none'}; color: #120A07; font: ${at === id ? 800 : 600} 17px/1.2 'Anek Telugu', sans-serif; cursor: pointer` }));
  return { ...out, told, yes: true, nav, rod: C.rod(390, 27), rodOn: at !== 'done', tabs: ['learn', 'quests', 'league', 'master'].includes(at),
    learn: at === 'learn', lesson: at === 'lesson', done: at === 'done', quests: at === 'quests', league: at === 'league', master: at === 'master',
    days: 7, petals: 480 + (bloomed ? 9 : 0) + (got ? 10 : 0), wash: lock === 'wash' ? 'Do the eye first' : 'Crimson wash', test: lock === 'test' ? 'Open all four flowers first' : 'Unit 2 test', tapWash: () => this.setState({ lock: 'wash' }), tapTest: () => this.setState({ lock: 'test' }), startWord: bloomed ? 'Again' : 'Start', start: go('lesson'), toLearn: go('learn'), finish: () => this.setState({ at: 'learn', bloomed: true, pick: -1, told: false, down: false }),
    press: () => this.setState({ down: true }), lift: () => down && this.setState({ down: false }) };
}
};
