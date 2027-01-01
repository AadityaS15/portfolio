// A small engine for the Cheriyal phones. Each screen is a template plus a class that works out its values.
// It compares the new tree with the old one and changes only what moved, so a tap is never lost mid-animation.
const Screens = {};

class ScreenLogic {
  constructor(props) { this.props = props; this.state = {}; }
  setState(next) {
    Object.assign(this.state, typeof next === 'function' ? next(this.state) : next);
    if (this.redraw) this.redraw();
  }
}

{
  const path = (scope, text) => {
    text = text.trim();
    if (text === 'true') return true;
    if (text === 'false') return false;
    return text.split('.').reduce((a, k) => (a == null ? a : a[k]), scope);
  };
  const fill = (text, scope) => {
    const whole = text.match(/^\{\{([^}]+)\}\}$/);
    return whole ? path(scope, whole[1]) : text.replace(/\{\{([^}]+)\}\}/g, (_, e) => path(scope, e) ?? '');
  };
  const camel = s => s.replace(/-(\w)/g, (_, c) => c.toUpperCase());
  const parsed = {};
  const template = name => (parsed[name] ||= [...new DOMParser().parseFromString(Screens[name].template, 'text/html').body.childNodes]);

  // Template to a light tree
  const grow = (node, scope, out) => {
    if (node.nodeType === 3) return void out.push({ text: String(fill(node.data, scope) ?? '') });
    if (node.nodeType !== 1) return;
    const tag = node.localName, inside = (s, o) => node.childNodes.forEach(k => grow(k, s, o));
    if (tag === 'sc-if') return void (fill(node.getAttribute('value'), scope) && inside(scope, out));
    if (tag === 'sc-for') return void (fill(node.getAttribute('list'), scope) || []).forEach(x => inside({ ...scope, [node.getAttribute('as')]: x }, out));
    const attrs = {}, on = {};
    for (const { name, value } of node.attributes) {
      if (name.startsWith('hint-')) continue;
      const v = fill(value, scope);
      if (tag === 'dc-import') attrs[camel(name)] = v;
      else if (name.startsWith('on')) on[name.slice(2)] = v;
      else attrs[name] = v;
    }
    if (tag === 'dc-import') return void out.push({ screen: attrs.name, props: attrs });
    const kids = [];
    inside(scope, kids);
    out.push({ tag, ns: node.namespaceURI, attrs, on, kids });
  };

  const same = (a, b) => a && a.tag === b.tag && a.screen === b.screen && ('text' in a) === ('text' in b);
  const setAttr = (el, k, v) => (v === false || v === undefined || v === null ? el.removeAttribute(k) : el.setAttribute(k, v === true && !k.startsWith('aria-') ? '' : v));
  const make = v => {
    if ('text' in v) return (v.el = document.createTextNode(v.text));
    if (v.screen) { v.el = document.createElement('div'); v.run = start(v.el, v.screen, v.props); return v.el; }
    const el = (v.el = document.createElementNS(v.ns, v.tag));
    for (const k in v.attrs) setAttr(el, k, v.attrs[k]);
    el.handlers = v.on;
    for (const k in v.on) el.addEventListener(k, e => el.handlers[k]?.(e));
    v.kids.forEach(k => el.append(make(k)));
    return el;
  };
  const drop = v => { v.run?.stop(); v.kids?.forEach(drop); };
  const patch = (parent, old, next) => {
    next.forEach((v, i) => {
      const o = old[i];
      if (!same(o, v)) { const el = make(v); if (o) { drop(o); o.el.replaceWith(el); } else parent.append(el); return; }
      v.el = o.el;
      if ('text' in v) { if (v.text !== o.text) v.el.data = v.text; return; }
      if (v.screen) { v.run = o.run; v.run.update(v.props); return; }
      for (const k in v.attrs) if (v.attrs[k] !== o.attrs[k]) setAttr(v.el, k, v.attrs[k]);
      for (const k in o.attrs) if (!(k in v.attrs)) v.el.removeAttribute(k);
      v.el.handlers = v.on;
      patch(v.el, o.kids, v.kids);
    });
    old.slice(next.length).forEach(o => { drop(o); o.el.remove(); });
  };

  const start = (host, name, props) => {
    const it = new Screens[name].logic(props);
    let tree = [], busy = false, again = false, ready = false;
    const draw = () => {
      if (busy) return void (again = true);
      busy = true;
      const next = [], values = it.renderVals();
      template(name).forEach(n => grow(n, values, next));
      patch(host, tree, next);
      tree = next; busy = false;
      if (again) { again = false; draw(); }
    };
    it.redraw = () => ready && draw();
    ready = true; draw();
    it.componentDidMount?.();
    return {
      it,
      update(p) { const was = it.props; it.props = p; if (Object.keys(p).some(k => p[k] !== was[k])) { draw(); it.componentDidUpdate?.(was); } },
      stop() { ready = false; it.componentWillUnmount?.(); tree.forEach(drop); }
    };
  };
  Screens.start = start;
}
