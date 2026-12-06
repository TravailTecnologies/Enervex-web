import { useState } from 'react';
import { useScrollY } from '../hooks.jsx';

const links = [['solutions', 'Solutions'], ['b2b', 'B2B Products'], ['ai', 'AI Software'], ['enterprise', 'Enterprise'], ['subsidy', 'Subsidies'], ['calculator', 'Calculator'], ['process', 'How it works'], ['faq', 'FAQ']];
export default function Nav() {
  const { y, pct } = useScrollY(); const [open, setOpen] = useState(false);
  return (
    <>
      <div className="progress" style={{ width: pct + '%' }} />
      <header className={'nav' + (y > 40 || open ? ' solid' : '')}>
        <a href="#home" className="brand logo-link" aria-label="ENERVEX Power Enterprise, home"><img src="/logo.png" alt="ENERVEX Power Enterprise: Clean Energy, Smart Future" width="965" height="309" /></a>
        <nav className={open ? 'open' : ''}>{links.map(([id, t]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{t}</a>)}</nav>
        <a href="#contact" className="btn btn-sm">Get free quote</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
      </header>
    </>
  );
}
