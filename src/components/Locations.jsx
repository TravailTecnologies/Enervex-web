import { useMemo, useRef, useState } from 'react';
import { Reveal } from '../hooks.jsx';
import { TN, IN, TN_OUT, INDIA_OUT, proj } from '../data.js';

export default function Locations({ onPick }) {
  const [mode, setMode] = useState('TN'); const [region, setRegion] = useState('All'); const [q, setQ] = useState('');
  const [tip, setTip] = useState(null); const box = useRef(null);
  const data = mode === 'TN' ? TN : IN, P = proj[mode], out = mode === 'TN' ? TN_OUT : INDIA_OUT;
  const regions = useMemo(() => ['All', ...new Set(data.map(d => d[3]))], [data]);
  const match = d => (region === 'All' || d[3] === region) && (!q || d[0].toLowerCase().includes(q.trim().toLowerCase()));
  const list = data.filter(match);
  const sw = m => { setMode(m); setRegion('All'); setQ(''); };
  const path = 'M' + out.map(([lo, la]) => P(la, lo).join(',')).join('L') + 'Z';
  const move = (e, d) => { const r = box.current.getBoundingClientRect(); setTip({ x: e.clientX - r.left + 14, y: e.clientY - r.top - 10, d }); };
  return (
    <section id="locations" className="sec dark"><div className="wrap">
      <Reveal as="p" className="eyebrow">Our footprint</Reveal>
      <Reveal as="h2">Based in Tamil Nadu, working across India</Reveal>
      <div className="mapwrap">
        <Reveal className="mapbox"><div ref={box} style={{ position: 'relative' }}>
          <div className="toggle"><button className={mode === 'TN' ? 'on' : ''} onClick={() => sw('TN')}>Tamil Nadu</button><button className={mode === 'IN' ? 'on' : ''} onClick={() => sw('IN')}>India</button></div>
          <svg id="map" viewBox="0 0 600 640" role="img" aria-label="Service locations map">
            <path className="land" d={path} />
            {data.map((d, i) => { const [n, la, lo, , major] = d, [x, y] = P(la, lo), hit = match(d);
              return (
                <g key={n + i} className={'pin' + (hit ? '' : ' dim')} onMouseMove={e => move(e, d)} onMouseLeave={() => setTip(null)} onClick={() => onPick(n.split(' (')[0])}>
                  <circle className="r" cx={x} cy={y} r="3" style={{ animationDelay: (i % 8) * .3 + 's' }} />
                  <circle className="c" cx={x} cy={y} r={major ? 5 : 3.4} />
                  {(major || (mode === 'TN' && hit)) && <text x={x + 8} y={y + 3}>{n.split(' (')[0]}</text>}
                </g>); })}
          </svg>
          {tip && <div className="tip" style={{ left: tip.x, top: tip.y, opacity: 1 }}><b>{tip.d[0]}</b><br />{tip.d[3]} · Sales &amp; service</div>}
        </div></Reveal>
        <Reveal className="list">
          <input type="search" placeholder="Search your city or district…" value={q} onChange={e => setQ(e.target.value)} />
          <div className="chips">{regions.map(r => <button key={r} className={r === region ? 'on' : ''} onClick={() => setRegion(r)}>{r}</button>)}</div>
          <ul id="cities">{list.length ? list.map(d => <li key={d[0]} onClick={() => onPick(d[0].split(' (')[0])}>{d[0]}<span>{d[3]}</span></li>) : <li>No match. Contact us; we may still serve you.</li>}</ul>
        </Reveal>
      </div>
    </div></section>
  );
}
