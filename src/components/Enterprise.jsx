import { useState } from 'react';
import { Reveal } from '../hooks.jsx';
import Icon from './Icon.jsx';

const sectors = {
  'Manufacturing': ['factory', 'Cut demand charges and daytime grid cost with rooftop or open-access solar, power-factor correction and AI load control on motors, compressors and HVAC.', ['Captive & group-captive solar', 'Harmonic & power-factor fixes', 'Peak-demand management']],
  'Hospitals': ['hospital', 'Reliable, clean power with seamless battery backup, safe electrical design and monitoring for critical loads.', ['Zero-break backup', 'Critical-load protection', '24×7 monitoring']],
  'Hotels & Hospitality': ['hotel', 'Solar hot water, heat pumps, smart room controls and energy analytics to lower per-room energy cost.', ['Occupancy-based room control', 'Solar water heating', 'Chiller & HVAC optimisation']],
  'Malls & Offices': ['building', 'Rooftop and carport solar, EV charging hubs and AI control of lighting, HVAC and lifts.', ['EV charging hubs', 'Tenant sub-metering', 'HVAC scheduling']],
  'Schools & Campuses': ['school', 'Multi-building solar, campus-wide metering and awareness dashboards that pay back and teach.', ['Roof & ground solar', 'Campus dashboard', 'OPEX / zero-capex model']],
  'Cold Chain & Agro': ['snow', 'Solar plus storage for refrigeration, pumping and processing where power cost and reliability decide margins.', ['Solar pumping (PM-KUSUM)', 'Cold-room optimisation', 'Backup storage']]
};
const models = [['CAPEX', 'You own the system from day one. Best long-term returns and depreciation benefits.'], ['OPEX / RESCO', 'We invest and operate; you pay only for the power at a lower tariff. Zero upfront cost.'], ['Open access / group captive', 'Buy cheaper renewable power for large loads from off-site plants.']];
const pack = ['Detailed energy audit', 'Solar, wind & storage engineering', 'LT/HT electrical works', 'ENERVEX AI energy platform', 'Statutory approvals handled', 'SLA-backed AMC & 24×7 monitoring'];

export default function Enterprise() {
  const ks = Object.keys(sectors), [k, setK] = useState(ks[0]); const [ico, d, l] = sectors[k];
  return (
    <section id="enterprise" className="sec"><div className="wrap">
      <Reveal as="p" className="eyebrow">ENERVEX Enterprise</Reveal>
      <Reveal as="h2">Energy engineering for factories, campuses and commercial sites</Reveal>
      <Reveal as="p" className="sub">One accountable team for audit, generation, storage, electrical works and AI optimisation, built around your tariff, operations and budget.</Reveal>
      <Reveal className="tabs tabs-lt" role="tablist">{ks.map(s => <button key={s} role="tab" aria-selected={s === k} className={s === k ? 'on' : ''} onClick={() => setK(s)}>{s}</button>)}</Reveal>
      <div className="ent-panel card" key={k}>
        <div className="ent-ico"><Icon n={ico} size={40} /></div>
        <div><h3>{k}</h3><p>{d}</p></div>
        <ul className="ticks">{l.map(x => <li key={x}>{x}</li>)}</ul>
      </div>
      <h3 className="subh2">Flexible ways to go green</h3>
      <div className="ent-models">{models.map(([t, p], i) => <Reveal key={t} delay={i * 90} className="card"><h4>{t}</h4><p>{p}</p></Reveal>)}</div>
      <Reveal className="ent-pack"><div><h3>The enterprise package</h3><p>Everything under one contract and one point of accountability.</p><a href="#contact" className="btn">Talk to our enterprise team</a></div>
        <ul className="ticks">{pack.map(x => <li key={x}>{x}</li>)}</ul></Reveal>
    </div></section>
  );
}
