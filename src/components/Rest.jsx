import { useState, useEffect } from 'react';
import { Reveal } from '../hooks.jsx';
import Icon from './Icon.jsx';

const TRACKS = {
  'Home & Small Business': [
    ['search', 'Free site survey', 'Day 1–2', 'We visit, check roof, shadow, wiring and your bill history.', ['Roof & shadow analysis', 'Load and bill review', 'No-obligation, free']],
    ['ruler', 'Design & quote', 'Day 3–4', 'You get a clear bill of materials with subsidy shown line by line.', ['Right-sized system', 'Brand options at each price', 'Savings & payback estimate']],
    ['doc', 'Registration', 'Week 1–2', 'We do the portal, DISCOM and loan paperwork for you.', ['Subsidy portal application', 'Net-metering request', 'Bank loan help if needed']],
    ['tools', 'Installation', '3–7 days', 'A certified crew installs, wires and protects the system safely.', ['Structure, panels, inverter', 'Earthing & surge protection', 'Clean finish, safety tested']],
    ['check', 'Inspection & net meter', '1–3 weeks', 'DISCOM inspects and the net meter is commissioned.', ['Inspection support', 'Meter swap', 'App & monitoring set up']],
    ['rupee', 'Subsidy & savings', 'About 30 days', 'Subsidy lands in your bank and your bill drops from the first month.', ['Direct bank credit', 'Monthly savings report', 'AMC & support']]
  ],
  'Enterprise & Industrial': [
    ['chart', 'Energy audit', 'Week 1–2', 'We study 12 months of bills, load profile and site conditions.', ['Demand & power-factor analysis', 'Waste & leakage hunt', 'Ranked savings list']],
    ['cpu', 'Solution design', 'Week 2–4', 'Solar, storage, electrical upgrades and AI control sized together.', ['Technical & financial model', 'CAPEX / OPEX options', 'Approvals roadmap']],
    ['doc', 'Contract & approvals', 'Week 4–8', 'Agreements, open-access / net-metering and statutory approvals.', ['Commercial terms', 'DISCOM / TEDA clearances', 'Safety & compliance']],
    ['tools', 'Engineering & install', '4–16 weeks', 'Phased execution with minimal disruption to operations.', ['Procurement of the right gear', 'Site HSE & QA', 'Shutdown planning']],
    ['check', 'Commissioning & AI go-live', '1–2 weeks', 'Testing, handover and the AI energy platform switched on.', ['Performance tests', 'Meters & sensors online', 'Team training']],
    ['trend', 'Operate & optimise', 'Ongoing', 'Continuous monitoring, reports and tuning so savings keep growing.', ['24×7 monitoring', 'Monthly savings report', 'SLA-backed AMC']]
  ]
};
export function Process() {
  const keys = Object.keys(TRACKS), [tk, setTk] = useState(keys[0]), [a, setA] = useState(0), [hold, setHold] = useState(false);
  const steps = TRACKS[tk];
  useEffect(() => { if (hold) return; const t = setInterval(() => setA(x => (x + 1) % steps.length), 3500); return () => clearInterval(t); }, [hold, steps.length]);
  const sw = k => { setTk(k); setA(0); };
  const [ico, name, dur, desc, pts] = steps[a];
  return (
    <section id="process" className="sec"><div className="wrap">
      <Reveal as="p" className="eyebrow">How it works</Reveal>
      <Reveal as="h2">From first call to lasting savings</Reveal>
      <Reveal className="tabs tabs-lt" role="tablist">{keys.map(k => <button key={k} role="tab" aria-selected={k === tk} className={k === tk ? 'on' : ''} onClick={() => sw(k)}>{k}</button>)}</Reveal>
      <Reveal className="stp" style={{ '--p': a / (steps.length - 1), '--n': steps.length }} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
        <div className="stp-line"><i /></div>
        <ol key={tk}>{steps.map(([ic, t, d], i) =>
          <li key={t} className={(i < a ? 'done ' : '') + (i === a ? 'on' : '')}>
            <button onClick={() => { setA(i); setHold(true); }} aria-current={i === a} aria-label={t}><span className="dot">{i < a ? <Icon n="check" size={22} /> : <Icon n={ic} size={22} />}</span><b>{t}</b><small>{d}</small></button>
          </li>)}</ol>
      </Reveal>
      <div className="stp-detail card" key={tk + a}>
        <div className="sd-l"><span className="sd-ico"><Icon n={ico} size={34} /></span><div><small>Step {a + 1} of {steps.length} · {dur}</small><h3>{name}</h3><p>{desc}</p></div></div>
        <ul className="ticks">{pts.map(x => <li key={x}>{x}</li>)}</ul>
      </div>
    </div></section>
  );
}

export const Why = () => (
  <section className="sec dark why"><div className="wrap grid3">
    {[['Broad engineering skills', 'Renewable generation, storage and core electrical work handled by one accountable team.'], ['Local service teams', 'Engineers and AMC support across Tamil Nadu and key Indian states.'], ['Measured savings', 'Software and meters show what you generate, use and save, so results are visible.']]
      .map(([t, d], i) => <Reveal key={t} delay={i * 100} className="card glass"><h3>{t}</h3><p>{d}</p></Reveal>)}
  </div></section>
);

const faq = [['Who is eligible for the PM Surya Ghar subsidy?', 'Indian residential households with a valid electricity connection and a suitable roof of their own. Installation must be through a registered vendor with DCR modules.'], ['How long until I receive the subsidy?', 'After inspection and net-meter commissioning, central subsidy is typically credited within about 30 days, subject to portal processing.'], ['Will solar work during power cuts?', 'Grid-tied systems switch off for safety. Add a hybrid inverter with battery storage for backup.'], ['Can I charge my EV from solar?', 'Yes. We integrate EV chargers with your solar system so daytime charging runs on your own generation.'], ['Do you only do solar?', 'No. Besides solar we do wind hybrids, battery storage, EV charging, electrical engineering, energy audits, energy-saving software and home-automation power-saver products.'], ['Can I save power without installing solar?', 'Yes. Smart controls, efficient appliances and fixing power factor or idle load can often reduce bills with a short payback. An energy audit tells you where.'], ['Do you serve outside Tamil Nadu?', 'Yes. See the India map above; for other regions we work with local partners and our own project teams.']];
export const FAQ = () => (
  <section id="faq" className="sec"><div className="wrap narrow">
    <Reveal as="p" className="eyebrow">FAQ</Reveal><Reveal as="h2">Common questions</Reveal>
    {faq.map(([q, a]) => <Reveal as="details" key={q}><summary>{q}</summary><p>{a}</p></Reveal>)}
  </div></section>
);

export function Contact({ city, setCity }) {
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async e => {
    e.preventDefault(); const f = e.target; setBusy(true); setMsg('');
    const d = Object.fromEntries(new FormData(f));
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'Something went wrong.');
      setMsg('✓ Thank you! Our team will call you shortly.'); f.reset(); setCity('');
    } catch (err) { setMsg('⚠ ' + err.message); }
    setBusy(false);
  };
  return (
    <section id="contact" className="sec dark contact"><div className="wrap grid2">
      <div>
        <p className="eyebrow">Get in touch</p><h2>Talk to an energy engineer</h2>
        <p className="sub">Tell us about your property or project and we'll respond with a free survey slot and a clear quote, with subsidies shown where applicable.</p>
        <p className="links"><a href="https://www.linkedin.com/company/enervexpowerenterprise" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href="https://www.instagram.com/enervex_power/" target="_blank" rel="noopener noreferrer">Instagram</a></p>
        <p className="note">Phone / email / address: add your official details here.</p>
      </div>
      <form className="card glass" onSubmit={submit}>
        <div className="f2"><input required placeholder="Full name" name="name" autoComplete="name" /><input placeholder="Company / organisation" name="company" autoComplete="organization" /></div>
        <div className="f2"><input required placeholder="Phone number" name="phone" pattern="[0-9+ ]{10,14}" inputMode="tel" autoComplete="tel" /><input type="email" placeholder="Work email" name="email" autoComplete="email" /></div>
        <div className="f2"><input placeholder="City / District" name="city" value={city} onChange={e => setCity(e.target.value)} />
          <select name="segment" defaultValue=""><option value="" disabled>Customer type</option><option>Home</option><option>Small business</option><option>Industry / Manufacturing</option><option>Commercial / Institution</option><option>Agriculture</option></select></div>
        <select name="interest"><option>Rooftop Solar</option><option>Wind / Hybrid</option><option>Battery Storage</option><option>EV Charging</option><option>AI Energy Software</option><option>Enterprise / Industrial</option><option>Home Automation / Power Savers</option><option>Electrical Engineering</option><option>Energy Audit</option><option>Complete Solution</option></select>
        <select name="bill" defaultValue=""><option value="" disabled>Monthly electricity bill (optional)</option><option>Below ₹10,000</option><option>₹10,000 – ₹50,000</option><option>₹50,000 – ₹2,00,000</option><option>Above ₹2,00,000</option></select>
        <textarea rows="3" name="message" placeholder="Tell us about your requirement" />
        <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
        <button className="btn full" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Request a consultation'}</button>
        <p className="note" role="status">{msg}</p>
      </form>
    </div></section>
  );
}

export const Footer = () => (
  <footer><div className="wrap">
    <div className="fcols">
      <div><span className="brand foot-logo"><img src="/logo.png" alt="ENERVEX Power Enterprise" width="965" height="309" /></span>
        <p>Renewable energy and electrical engineering, energy-saving software and smart power-saver products for homes and enterprises across Tamil Nadu and India.</p></div>
      <div><h5>Solutions</h5><a href="#solutions">Solar, wind &amp; storage</a><a href="#solutions">EV charging</a><a href="#products">Home automation</a><a href="#solutions">Electrical engineering</a></div>
      <div><h5>Enterprise</h5><a href="#enterprise">Industries we serve</a><a href="#ai">ENERVEX AI</a><a href="#enterprise">Commercial models</a><a href="#calculator">Savings calculator</a></div>
      <div><h5>Company</h5><a href="#process">How it works</a><a href="#locations">Locations</a><a href="#faq">FAQ</a><a href="#contact">Contact</a>
        <a href="https://www.linkedin.com/company/enervexpowerenterprise" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://www.instagram.com/enervex_power/" target="_blank" rel="noopener noreferrer">Instagram</a></div>
    </div>
    <div className="fbase"><span>© {new Date().getFullYear()} ENERVEX Power Enterprise Private Limited. All rights reserved.</span><span>Subsidy and savings figures are indicative and subject to change.</span></div>
  </div></footer>
);
