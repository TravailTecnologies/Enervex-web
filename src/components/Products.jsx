import { Reveal } from '../hooks.jsx';

const software = [
  ['Real-time monitoring', 'See consumption, solar generation and battery state per circuit, floor or site.'],
  ['Waste detection', 'Flags idle loads, night-time base load, peak-demand spikes and poor power factor.'],
  ['Automated schedules', 'Rules that shift or shed load, such as pumps, geysers, AC and chargers, to cheaper or solar hours.'],
  ['Bill & savings reports', 'Monthly reports with tariff analysis and the rupees saved versus last period.']
];
const products = [
  ['Smart switches & plugs', 'Schedule, monitor and cut standby power on any appliance.'],
  ['Occupancy & daylight sensors', 'Lights and fans run only when a room is in use.'],
  ['Smart energy meters', 'Sub-metering for homes, PGs, shops and factories with app access.'],
  ['AC & geyser controllers', 'Temperature and time logic that stops over-cooling and over-heating.'],
  ['Pump & motor automation', 'Auto on/off by tank level and solar availability; dry-run protection.'],
  ['Efficient appliances', 'BLDC fans, LED lighting, inverter ACs, heat pumps and solar water heaters.']
];
const List = ({ rows }) => <div className="mini">{rows.map(([t, d], i) => <Reveal key={t} delay={(i % 3) * 80} className="card"><h4>{t}</h4><p>{d}</p></Reveal>)}</div>;

export default function Products() {
  return (
    <section id="products" className="sec dark"><div className="wrap">
      <Reveal as="p" className="eyebrow">Smart power savers</Reveal>
      <Reveal as="h2">Use less, waste nothing: software and smart-home products</Reveal>
      <Reveal as="p" className="sub">Generating clean power is half the job. We also reduce what you consume, with software that finds waste and automation products that stop it, for homes, offices and industry.</Reveal>
      <h3 className="subh">Energy-saving software</h3>
      <List rows={software} />
      <h3 className="subh">Home automation &amp; power-saver products</h3>
      <List rows={products} />
      <Reveal><a href="#contact" className="btn">Ask for a savings plan</a></Reveal>
    </div></section>
  );
}
