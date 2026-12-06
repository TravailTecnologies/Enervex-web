import { useState } from 'react';
import { Reveal } from '../hooks.jsx';
import Icon from './Icon.jsx';

const cats = ['All', 'Solar', 'Storage', 'Smart control', 'Efficiency'];
const items = [
  ['Solar', 'sun', 'Solar PV modules', 'Mono PERC / TOPCon panels in bulk for rooftop and ground-mount projects.', ['Project & pallet quantities', 'Datasheets on request']],
  ['Solar', 'bolt', 'Solar inverters', 'String and hybrid inverters sized for commercial and industrial loads.', ['On-grid, hybrid & off-grid', 'Remote monitoring ready']],
  ['Storage', 'battery', 'Battery storage systems', 'LFP battery packs and racks for backup, peak shaving and solar shifting.', ['Scalable by rack', 'BMS with app access']],
  ['Storage', 'plug', 'EV charging equipment', 'AC and DC chargers for fleets, offices, malls and residential societies.', ['Load-managed charging', 'Billing & access control']],
  ['Smart control', 'chart', 'Smart energy meters', 'Sub-metering for tenants, PGs, factories and multi-site chains.', ['Per-circuit visibility', 'Cloud dashboard']],
  ['Smart control', 'sliders', 'Automation controllers', 'Pump, AC and geyser controllers that cut waste automatically.', ['Schedules & sensors', 'Dry-run protection']],
  ['Efficiency', 'bulb', 'LED & BLDC fixtures', 'Efficient lighting and BLDC fans for large retrofits and new builds.', ['Bulk retrofit packs', 'Low standby draw']],
  ['Efficiency', 'snow', 'Heat pumps & solar water heaters', 'Replace electric geysers in hotels, hostels, hospitals and homes.', ['Sized per occupancy', 'Fast payback']]
];
const terms = [
  ['rupee', 'Bulk pricing', 'Volume-tiered quotes for dealers, EPCs and enterprises.'],
  ['doc', 'GST invoicing', 'Proper tax invoices and purchase-order support.'],
  ['check', 'Warranty & support', 'Manufacturer warranty with ENERVEX after-sales help.'],
  ['tools', 'Install & commission', 'Optional site survey, installation and handover.']
];

export default function B2B() {
  const [cat, setCat] = useState('All');
  const shown = items.filter(i => cat === 'All' || i[0] === cat);
  return (
    <section id="b2b" className="sec"><div className="wrap">
      <Reveal as="p" className="eyebrow">B2B supply</Reveal>
      <Reveal as="h2">Energy products for business: buy in bulk, direct from ENERVEX</Reveal>
      <Reveal as="p" className="sub">Supplying across India: installers, EPC contractors, dealers, developers and enterprises with solar, storage, EV charging and energy-saving equipment, backed by quotes, invoicing and delivery support.</Reveal>
      <div className="tabs tabs-lt" role="tablist">{cats.map(c => <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="grid3 b2b-grid">
        {shown.map(([c, ico, t, d, pts]) => (
          <div key={t} className="card b2b-card">
            <div className="ico"><Icon n={ico} size={28} /></div>
            <span className="b2b-tag">{c}</span>
            <h3>{t}</h3><p>{d}</p>
            <ul className="ticks">{pts.map(p => <li key={p}>{p}</li>)}</ul>
            <a href="#contact" className="b2b-cta">Request bulk quote →</a>
          </div>
        ))}
      </div>
      <div className="b2b-terms">
        {terms.map(([ico, t, d], i) => <Reveal key={t} delay={i * 80} className="b2b-term"><Icon n={ico} size={26} /><div><h4>{t}</h4><p>{d}</p></div></Reveal>)}
      </div>
      <Reveal className="b2b-banner">
        <div><h3>Dealer, installer or procurement team?</h3><p>Share your requirement and quantity. We supply across India and will respond with a quote and lead time.</p></div>
        <a href="#contact" className="btn">Get a B2B quote</a>
      </Reveal>
    </div></section>
  );
}
