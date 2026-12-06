import { useState, useEffect } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Solutions from './components/Solutions.jsx';
import Products from './components/Products.jsx';
import B2B from './components/B2B.jsx';
import AI from './components/AI.jsx';
import Enterprise from './components/Enterprise.jsx';
import Subsidy from './components/Subsidy.jsx';
import Calculator from './components/Calculator.jsx';
import Locations from './components/Locations.jsx';
import { Process, Why, FAQ, Contact, Footer } from './components/Rest.jsx';

export default function App() {
  const [city, setCity] = useState('');
  useEffect(() => {
    const f = e => { const c = e.target.closest?.('.card, .stp-detail'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); };
    addEventListener('mousemove', f); return () => removeEventListener('mousemove', f);
  }, []);
  const pick = c => { setCity(c); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); };
  return (<>
    <Nav /><Hero /><Solutions /><Products /><B2B /><AI /><Enterprise /><Subsidy /><Calculator />
    <Locations onPick={pick} /><Process /><Why /><FAQ />
    <Contact city={city} setCity={setCity} /><Footer />
  </>);
}
