import { useState } from 'react';
import { useScrollY } from '../hooks.jsx';

const links = [['solutions', 'Solutions'], ['b2b', 'B2B Products'], ['ai', 'AI Software'], ['enterprise', 'Enterprise'], ['subsidy', 'Subsidies'], ['calculator', 'Calculator'], ['process', 'How it works'], ['faq', 'FAQ']];
export default function Nav() {
  const { y, pct } = useScrollY(); const [open, setOpen] = useState(false);
  return (
    <>
      <div className="progress" style={{ width: pct + '%' }} />
      <header className={'nav' + (y > 40 || open ? ' solid' : '')}>
        <a href="#home" className="brand logo-link" aria-label="ENERVEX Power Enterprise, home">
          <svg className="lg-mark" viewBox="0 0 48 48" aria-hidden="true">
            <defs><linearGradient id="lgA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1a3fb0" /><stop offset="1" stopColor="#1f8a3a" /></linearGradient></defs>
            <rect width="48" height="48" rx="14" fill="url(#lgA)" />
            <path d="M14 13h17v5H20v4h9v5h-9v4h11v5H14z" fill="#fff" />
            <path d="M34 13l-7 13h5l-4 11 10-15h-6z" fill="#7dff9e" />
          </svg>
          <span className="lg-text"><b><i>ENER</i><u>VEX</u></b><small>Power Enterprise</small></span>
        </a>
        <nav className={open ? 'open' : ''}>{links.map(([id, t]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{t}</a>)}</nav>
        <a href="#contact" className="btn btn-sm">Get free quote</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
      </header>
    </>
  );
}
