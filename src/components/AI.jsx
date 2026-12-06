import { useEffect, useRef, useState } from 'react';
import { Reveal } from '../hooks.jsx';
import Icon from './Icon.jsx';

const steps = [['signal', 'Sense', 'Smart meters, CTs and sensors stream power, temperature and occupancy.'], ['cpu', 'Learn', 'AI learns each site’s normal pattern by hour, day and season.'], ['sliders', 'Act', 'Switches off idle load, shifts heavy use and dispatches solar and battery.'], ['trend', 'Report', 'Every unit and rupee saved is tracked and explained.']];
const feats = [
  ['Waste detection', 'Spots idle machines, always-on lighting, night base load and leaking circuits.'],
  ['Auto-control', 'Closes the loop: sends switch-off and set-point commands without manual effort.'],
  ['Demand forecasting', 'Predicts load and solar output to avoid peak-demand charges.'],
  ['Solar & battery dispatch', 'Decides when to charge, discharge or export for the best tariff outcome.'],
  ['Predictive alerts', 'Warns of failing motors, loose connections and poor power factor early.'],
  ['Multi-site view', 'One dashboard for every home, plant, branch or campus.']
];
const events = ['Idle AC in Block B switched off', 'Pump moved to solar hours', 'Peak demand avoided: load shifted', 'Night base load flagged in Store 2', 'Battery charged from surplus solar', 'Power-factor drop detected, alert sent', 'Lights dimmed in unoccupied zone', 'EV chargers staggered to cap demand'];

function Live() {
  const [pts, setPts] = useState(() => Array.from({ length: 48 }, (_, i) => 60 + 25 * Math.sin(i / 6) + (i * 7 % 9)));
  const [log, setLog] = useState([events[0], events[1], events[2]]);
  const [saved, setSaved] = useState(1240);
  const t = useRef(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      t.current++;
      setPts(p => [...p.slice(1), 60 + 25 * Math.sin((t.current + 48) / 6) + Math.random() * 10]);
      setSaved(s => s + Math.round(1 + Math.random() * 4));
      if (t.current % 4 === 0) setLog(l => [events[(t.current / 4 + 2) % events.length | 0], ...l].slice(0, 4));
    }, 900);
    return () => clearInterval(id);
  }, []);
  const W = 480, H = 170, mx = 110;
  const x = i => i / (pts.length - 1) * W, y = v => H - v / mx * H;
  const line = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const base = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v * 1.28 + 4).toFixed(1)}`).join('');
  return (
    <div className="live card glass" role="img" aria-label="Illustrative live dashboard">
      <div className="live-h"><span className="dotlive" /> LIVE · ENERVEX AI <em>demo data</em></div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="lchart">
        <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#00e08a" stopOpacity=".45" /><stop offset="1" stopColor="#00e08a" stopOpacity="0" /></linearGradient></defs>
        <path d={base + `L${W},${H}L0,${H}Z`} fill="rgba(255,179,32,.08)" /><path d={base} className="lbase" />
        <path d={line + `L${W},${H}L0,${H}Z`} fill="url(#lg)" /><path d={line} className="lline" />
      </svg>
      <div className="lleg"><span><i style={{ background: '#ffb320' }} />Without AI</span><span><i style={{ background: '#00e08a' }} />With AI</span></div>
      <ul className="lfeed">{log.map((e, i) => <li key={e + i} style={{ opacity: 1 - i * .2 }}>{e}</li>)}</ul>
    </div>
  );
}

export default function AI() {
  return (
    <section id="ai" className="sec dark ai"><div className="wrap">
      <Reveal as="p" className="eyebrow">ENERVEX AI · Energy intelligence</Reveal>
      <Reveal as="h2">AI software that finds and stops energy waste, automatically</Reveal>
      <Reveal as="p" className="sub">Most sites lose power to idle equipment, bad scheduling and peak-demand penalties nobody notices. ENERVEX AI watches every load, learns what is normal and acts on waste in real time.</Reveal>
      <div className="ai-top">
        <Reveal className="ai-steps">{steps.map(([i, t, d], k) => <div key={t} className="ai-st"><span><Icon n={i} size={26} /></span><div><h4>{k + 1}. {t}</h4><p>{d}</p></div></div>)}</Reveal>
        <Reveal><Live /></Reveal>
      </div>
      <div className="mini">{feats.map(([t, d], i) => <Reveal key={t} delay={(i % 3) * 80} className="card"><h4>{t}</h4><p>{d}</p></Reveal>)}</div>
      <Reveal className="cta"><a href="#contact" className="btn">Book an AI demo</a><a href="#enterprise" className="btn ghost">See enterprise solutions</a></Reveal>
      <p className="disc">The live panel above is an illustrative simulation, not real customer data. Actual savings depend on the site, equipment and tariff, and are confirmed after an audit.</p>
    </div></section>
  );
}
