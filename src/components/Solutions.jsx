import { useRef, useState, useEffect } from 'react';
import { Reveal } from '../hooks.jsx';
import Icon from './Icon.jsx';

const items = [
  ['sun', 'Solar PV', 'On-grid, off-grid and hybrid rooftop and ground-mount systems for homes, societies, factories, schools and farms. DCR options for subsidy.', ['1 kW – 1 MW+', 'Net-metering support', 'Remote monitoring']],
  ['wind', 'Wind & Hybrid Systems', 'Small wind and solar-wind hybrid systems for farms, telecom, remote sites and campuses where wind adds to solar yield.', ['Site wind assessment', 'Hybrid controllers', 'Off-grid & grid-tied']],
  ['battery', 'Battery Storage', 'LiFePO₄ battery energy storage for backup, peak shaving and solar self-consumption, from home to industrial.', ['5 kWh – multi-MWh', 'Smart BMS', 'Seamless backup switchover']],
  ['plug', 'EV Charging', 'AC and DC chargers for homes, apartments, offices, fleets and highway sites, solar-integrated and OCPP-ready.', ['3.3 kW – 120 kW', 'Load management', 'Billing & app integration']],
  ['chart', 'Energy Saving Software', 'Monitoring and energy-management software that finds waste, tracks every unit and automates savings across sites.', ['Live dashboards', 'Bill & demand analytics', 'Alerts & reports']],
  ['home', 'Home Automation', 'Smart switches, sensors and scheduling that switch off wasted load automatically and let you control your home from your phone.', ['Voice & app control', 'Occupancy & timer logic', 'Retrofit, no re-wiring']],
  ['bulb', 'Power-Saver Products', 'Energy-efficient appliances and devices: LED lighting, BLDC fans, smart plugs, meters, solar water heaters and more.', ['Lower running cost', 'Fast payback', 'Home & commercial']],
  ['bolt', 'Electrical Engineering', 'LT/HT panels, wiring, earthing, power-factor correction, harmonic filtering, lightning protection and full electrical contracting.', ['Design & execution', 'Power quality', 'Testing & commissioning']],
  ['search', 'Energy Audits & Consulting', 'Detailed audits of your electricity use with a ranked list of savings, renewable options and payback for each measure.', ['Load & bill analysis', 'Thermal & electrical survey', 'ROI-based action plan']]
];
function Tilt({ children }) { return <article className="card">{children}</article>; }
export default function Solutions() {
  const tr = useRef(null), [idx, setIdx] = useState(0), hold = useRef(false), drag = useRef(null);
  const step = () => { const c = tr.current?.firstElementChild; return c ? c.offsetWidth + 26 : 340; };
  const go = i => { const n = Math.max(0, Math.min(items.length - 1, i)); tr.current.scrollTo({ left: n * step(), behavior: 'smooth' }); };
  const onScroll = () => setIdx(Math.round(tr.current.scrollLeft / step()));
  useEffect(() => {
    const t = setInterval(() => { if (hold.current || !tr.current) return; const el = tr.current; const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4; el.scrollTo({ left: end ? 0 : el.scrollLeft + step(), behavior: 'smooth' }); }, 3800);
    return () => clearInterval(t);
  }, []);
  const down = e => { if (e.pointerType !== 'mouse') return; drag.current = { x: e.clientX, l: tr.current.scrollLeft }; tr.current.classList.add('drag'); };
  const move = e => { if (drag.current) tr.current.scrollLeft = drag.current.l - (e.clientX - drag.current.x); };
  const up = () => { drag.current = null; tr.current?.classList.remove('drag'); };
  return (
    <section id="solutions" className="sec"><div className="wrap">
      <Reveal as="p" className="eyebrow">What we do</Reveal>
      <Reveal as="h2">Renewable power, electrical engineering and smart savings, from one team</Reveal>
      <div className="hs-bar">
        <span className="hs-count"><b>{String(idx + 1).padStart(2, '0')}</b> / {String(items.length).padStart(2, '0')}</span>
        <div className="hs-btns"><button aria-label="Previous" onClick={() => go(idx - 1)} disabled={idx === 0}>←</button><button aria-label="Next" onClick={() => go(idx + 1)} disabled={idx === items.length - 1}>→</button></div>
      </div>
    </div>
      <div className="hs" ref={tr} onScroll={onScroll} onMouseEnter={() => hold.current = true} onMouseLeave={() => { hold.current = false; up(); }} onTouchStart={() => hold.current = true} onTouchEnd={() => setTimeout(() => hold.current = false, 4000)} onPointerDown={down} onPointerMove={move} onPointerUp={up}>
        {items.map(([i, t, d, l], k) => <div className="hs-item" key={t}><Tilt><span className="num">{String(k + 1).padStart(2, '0')}</span><div className="ico"><Icon n={i} size={30} /></div><h3>{t}</h3><p>{d}</p><ul>{l.map(x => <li key={x}>{x}</li>)}</ul></Tilt></div>)}
      </div>
      <div className="wrap">
      <div className="hs-dots">{items.map((x, k) => <button key={k} aria-label={'Go to ' + (k + 1)} className={k === idx ? 'on' : ''} onClick={() => go(k)} />)}</div>
      <Reveal className="pipe">
        <p className="pipe-h">How the energy flows</p>
        <ol>
          {[['sun', 'Sun & wind', 'Free, clean input'], ['bolt', 'Generation', 'Solar & wind output'], ['battery', 'Inverter + battery', 'Convert and store'], ['cpu', 'Smart controls & AI', 'Optimise every kWh'], ['plug', 'Site / grid / EV', 'Power where needed']].map(([ic, t, d], i) => (
            <li key={t} style={{ '--i': i }}><span className="pipe-n">{i + 1}</span><div className="pipe-ic"><Icon n={ic} size={26} /></div><div className="pipe-t"><b>{t}</b><small>{d}</small></div></li>
          ))}
        </ol>
      </Reveal>
    </div></section>
  );
}
