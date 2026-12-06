import { useState } from 'react';
import { Reveal } from '../hooks.jsx';

const Ticks = ({ l }) => <ul className="ticks">{l.map(x => <li key={x}>{x}</li>)}</ul>;
const tabs = {
  'Residential Solar': (
    <div className="grid2">
      <div className="card glass"><h3>PM Surya Ghar: Muft Bijli Yojana (Central)</h3>
        <table><thead><tr><th>System size</th><th>Central subsidy</th></tr></thead><tbody>
          <tr><td>Up to 2 kW</td><td>₹30,000 per kW</td></tr>
          <tr><td>Additional 1 kW (2–3 kW)</td><td>₹18,000 per kW</td></tr>
          <tr><td>3 kW and above</td><td className="hl">₹78,000 (maximum)</td></tr></tbody></table>
        <p className="note">Apply on pmsuryaghar.gov.in. Requires DCR modules and a registered vendor. Collateral-free loans available at concessional rates.</p></div>
      <div className="card glass"><h3>Tamil Nadu State Top-up</h3>
        <p>Tamil Nadu has offered an additional state subsidy for residential rooftop solar (commonly cited at up to ₹20,000 for systems up to 3 kW) via TNPDCL / TEDA, alongside net-metering benefits.</p>
        <Ticks l={['Net metering via TNPDCL', 'Electricity bill reduced to near zero', 'Subsidy credited directly to bank']} />
        <p className="note">We confirm the current state amount before you sign; it depends on the active notification.</p></div>
    </div>),
  'Farmers (PM-KUSUM)': (
    <div className="grid2">
      <div className="card glass"><h3>PM-KUSUM Component B &amp; C</h3><Ticks l={['Standalone solar pumps: about 30% central + state share, farmer pays the balance', 'Solarisation of grid-connected agricultural pumps', 'Sell surplus power to DISCOM for extra income']} /></div>
      <div className="card glass"><h3>Why it works</h3><p>Daytime irrigation power, no diesel, no load-shedding, and a 25-year asset. Typical farmer contribution is about 40% of the benchmark cost. We help with TEDA registration and site survey.</p></div>
    </div>),
  'Commercial / Industrial': (
    <div className="grid2">
      <div className="card glass"><h3>Commercial &amp; Industrial</h3><Ticks l={['40% accelerated depreciation (per prevailing IT rules)', 'Open access / captive and group captive models', 'OPEX (RESCO / PPA) model with zero upfront cost', 'Net-metering or behind-the-meter use']} /></div>
      <div className="card glass"><h3>Housing societies &amp; RWAs</h3><p>Central support is available for common-facility solar in group housing societies (indicatively ₹18,000 per kW up to 500 kW total). We design shared systems with equitable bill credits.</p></div>
    </div>),
  'EV & Storage': (
    <div className="grid2">
      <div className="card glass"><h3>EV Incentives</h3><Ticks l={['PM E-DRIVE support for EVs and public charging infrastructure', 'Tamil Nadu EV policy: road tax / registration concessions (check current validity)', 'Concessional EV tariff for charging connections']} /></div>
      <div className="card glass"><h3>Battery Storage</h3><p>Storage is increasingly supported by viability-gap and PLI-linked schemes. For homes it is not yet separately subsidised, but we structure it with solar to maximise savings and backup.</p></div>
    </div>)
};
export default function Subsidy() {
  const [t, setT] = useState('Residential Solar');
  return (
    <section id="subsidy" className="sec dark"><div className="wrap">
      <Reveal as="p" className="eyebrow">Subsidy &amp; incentives</Reveal>
      <Reveal as="h2">Government support, simplified</Reveal>
      <Reveal as="p" className="sub">We handle registration, DISCOM approval, inspection and subsidy claim. Figures are indicative; scheme rules change, so we confirm current terms before you sign.</Reveal>
      <Reveal className="tabs" role="tablist">{Object.keys(tabs).map(k => <button key={k} role="tab" aria-selected={k === t} className={k === t ? 'on' : ''} onClick={() => setT(k)}>{k}</button>)}</Reveal>
      <div className="panel on" key={t}>{tabs[t]}</div>
      <p className="disc">Disclaimer: subsidy amounts, eligibility and deadlines are set by MNRE / state agencies and may change. Always confirm on official portals.</p>
    </div></section>
  );
}
