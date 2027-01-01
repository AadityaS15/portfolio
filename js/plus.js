// The Unacademy pilot, worked out the way the team's sheet does it. Everything is for one student for one year, in rupees.
window.Plus = (() => {
  const RED = '#A3452E', GRN = '#24573F', INK = '#151412';
  // what's left of the price after 18% tax, teaching, delivery and a 3% refund reserve
  const left = price => { const net = price / 1.18; return net - 950 - 420 - net * .03; };
  const run = ({ free = 6, price = 3999, ads = 1 } = {}) => { const f = free / 10, cost = 350 * f + 2350 * ads * (1 - f), each = left(price) - cost; return { left: left(price), cost, each, lakh: (each * 10000 - 4e6) / 1e5 }; };
  const rs = n => '₹' + Math.round(Math.abs(n)).toLocaleString('en-IN');
  // a half sun: it stands on the line for a profit, hangs from it for a loss, and its area is the amount
  const sun = (svg, lakh, { ink = INK, ground = '#E0A93F', moving = 0 } = {}) => {
    const R = Math.min(196, Math.sqrt(Math.abs(lakh)) * 18), up = lakh >= 0, n = Math.round(lakh), t = `${n < 0 ? '−' : '+'}₹${Math.abs(n)} lakh`, big = R > 92;
    svg.innerHTML = `<path d="${up ? Mark.dome(0, R) : Mark.bowl(0, R)}" transform="translate(320 220)" fill="${up ? ink : RED}"/>${big ? [.72, .46].map(k => `<path d="${up ? Mark.dome(0, R * k) : Mark.bowl(0, R * k)}" transform="translate(320 220)" fill="none" stroke="${ground}" stroke-opacity=".28" stroke-width="2"/>`).join('') : ''}<path d="M0 216h640v8H0z" fill="${ink}"/><text x="320" y="${up ? 312 : 168}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="850" font-size="76" letter-spacing="-3.5" fill="${ink}">${n === 0 && !moving ? 'Nothing either way' : t}</text><text x="2" y="${up ? 246 : 206}" font-family="Archivo,sans-serif" font-weight="600" font-size="17" fill="${ink}">${up ? '' : ''}</text>`;
    if (n === 0 && !moving) svg.querySelector('text').setAttribute('font-size', 46);
  };
  return { run, left, sun, rs, RED, GRN };
})();
