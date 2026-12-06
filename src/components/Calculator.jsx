import { useState } from 'react';
import { Reveal } from '../hooks.jsx';

const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
export function estimate(b, type) {
  const rate = type === 'com' ? 9 : 7;
  let kw = Math.max(1, Math.round(b / rate / 120));
  kw = Math.min(kw, type === 'com' ? 500 : 10);
  const cost = kw * (type === 'com' ? 52000 : 60000);
  let cen = 0, st = 0;
  if (type !== 'com') {
    cen = Math.min(kw, 2) * 30000 + (kw > 2 ? Math.min(kw, 3) - 2 : 0) * 18000;
    if (type === 'res' && kw <= 3) st = 20000;
  }
  const net = cost - cen - st, save = kw * 120 * 12 * rate * .95;
  return { kw, cost, cen, st, net, save, pay: net / save, co2: Math.round(kw * 120 * 12 * .82 / 100) / 10 };
}
export default function Calculator() {
  const [b, setB] = useState(3000); const [type, setType] = useState('res');
  const r = estimate(b, type);
  const Row = ({ k, v, big, green }) => <div className={'row' + (big ? ' big' : '')}><span>{k}</span><b className={green ? 'green' : ''}>{v}</b></div>;
  return (
    <section id="calculator" className="sec"><div className="wrap calc">
      <div>
        <Reveal as="p" className="eyebrow">Instant estimate</Reveal>
        <Reveal as="h2">Solar savings &amp; subsidy calculator</Reveal>
        <Reveal as="p" className="sub">Move the slider to your average monthly electricity bill.</Reveal>
        <Reveal as="label" className="range">Monthly bill: <b>{inr(b)}</b>
          <input type="range" min="500" max="30000" step="250" value={b} onChange={e => setB(+e.target.value)} /></Reveal>
        <Reveal as="label" className="sel">Customer type
          <select value={type} onChange={e => setType(e.target.value)}><option value="res">Residential (Tamil Nadu)</option><option value="resIN">Residential (other state)</option><option value="com">Commercial / Industrial</option></select></Reveal>
      </div>
      <Reveal className="result">
        <Row big k="Recommended system" v={r.kw + ' kW'} />
        <Row k="Estimated cost" v={inr(r.cost)} />
        <Row green k="Central subsidy" v={r.cen ? '− ' + inr(r.cen) : 'Not applicable'} />
        <Row green k="State subsidy (indicative)" v={r.st ? '− ' + inr(r.st) : '—'} />
        <Row big k="Net investment" v={inr(r.net)} />
        <Row k="Yearly savings" v={inr(r.save)} />
        <Row k="Payback" v={r.pay.toFixed(1) + ' years'} />
        <Row k="CO₂ avoided / year" v={r.co2 + ' tonnes'} />
        <div className="bar"><i style={{ width: Math.max(8, 100 - r.pay * 12) + '%' }} /></div>
        <a href="#contact" className="btn full">Book a site survey</a>
        <p className="note">Assumes ~₹7/unit tariff, ~4 units/kW/day, ₹60,000/kW. Real quotes depend on roof, load and equipment.</p>
      </Reveal>
    </div></section>
  );
}
