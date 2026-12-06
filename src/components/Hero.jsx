import { useEffect, useRef } from 'react';
import { Reveal } from '../hooks.jsx';

function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, cx = cv.getContext('2d'); let W, H, ps = [], raf, mx = 0, my = 0;
    const resize = () => {
      W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; mx = W * .7; my = H * .3;
      ps = Array.from({ length: Math.min(90, Math.floor(W / 14)) }, () => ({ x: Math.random() * W, y: Math.random() * H, v: .2 + Math.random() * .6, r: 1 + Math.random() * 2, a: Math.random() * 6 }));
    };
    const move = e => { mx = e.clientX; my = e.clientY; };
    resize(); addEventListener('resize', resize); addEventListener('mousemove', move);
    const draw = t => {
      cx.clearRect(0, 0, W, H);
      ps.forEach(p => {
        p.y -= p.v; p.x += Math.sin(t / 1500 + p.a) * .3;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        const g = Math.max(0, 1 - Math.hypot(p.x - mx, p.y - my) / 200);
        cx.fillStyle = `rgba(${g > 0 ? '255,184,0' : '25,211,122'},${.25 + g * .6})`;
        cx.beginPath(); cx.arc(p.x, p.y, p.r + g * 2, 0, 6.3); cx.fill();
      });
      for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
        const a = ps[i], b = ps[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 110) { cx.strokeStyle = `rgba(25,211,122,${.12 * (1 - d / 110)})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('mousemove', move); };
  }, []);
  return <canvas id="bg" ref={ref} />;
}

export default function Hero() {
  return (
    <>
      <section className="hero" id="home">
        <div className="aurora" /><div className="gridbg" /><Particles /><div className="sun"><i /></div>
        <svg className="turbine" viewBox="0 0 200 320" aria-hidden="true">
          <path d="M96 150h8l6 170H90z" fill="rgba(255,255,255,.18)" />
          <g className="blades" style={{ transformOrigin: '100px 140px' }}>
            {[0, 120, 240].map(a => <path key={a} transform={`rotate(${a} 100 140)`} d="M100 140 C94 90 96 40 100 8 C104 40 106 90 100 140Z" fill="url(#bl)" />)}
          </g>
          <circle cx="100" cy="140" r="8" fill="#22d3ee" />
          <defs><linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset="1" stopColor="#22d3ee" stopOpacity=".5" /></linearGradient></defs>
        </svg>
        <div className="chips-f" aria-hidden="true">
          <div className="fchip c1"><i className="live-dot" /> AI switched off idle load</div>
          <div className="fchip c2"><i className="live-dot sun-dot" /> Solar charging battery</div>
          <div className="fchip c3"><i className="live-dot ev-dot" /> EV charging on surplus power</div>
        </div>
        <div className="wrap hero-in">
          <Reveal as="p" className="eyebrow">Power Enterprise · Tamil Nadu &amp; Pan-India</Reveal>
          <Reveal as="h1">Engineering <span className="grad">renewable, efficient</span> power for India.</Reveal>
          <Reveal as="p" className="lead">Solar, wind, storage, EV charging and complete electrical engineering, plus AI energy software and smart-home power-saver products that find and stop wasted power. Designed, installed and supported end-to-end.</Reveal>
          <Reveal className="cta"><a href="#enterprise" className="btn">Enterprise solutions</a><a href="#solutions" className="btn ghost">Explore all solutions</a></Reveal>
          <Reveal className="stats pillars">
            <div><b>Renewable</b><span>Solar, wind &amp; storage</span></div>
            <div><b>Intelligent</b><span>AI that stops energy waste</span></div>
            <div><b>Electrical</b><span>Engineering &amp; power quality</span></div>
            <div><b>Smart home</b><span>Automation &amp; power savers</span></div>
          </Reveal>
        </div>
        <div className="scroll">scroll</div>
      </section>
      <div className="marquee" aria-hidden="true"><div className="track">
        {[0, 1].flatMap(k => ['Solar & Wind', 'Battery Storage', 'EV Charging', 'AI Energy Software', 'Home Automation', 'Electrical Engineering', 'Energy Audits', 'Enterprise Solutions'].map(t => <span key={k + t}>{t}</span>))}
      </div></div>
    </>
  );
}
