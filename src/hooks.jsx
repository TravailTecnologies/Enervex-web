import { useEffect, useRef, useState } from 'react';

export function useReveal(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.transitionDelay = delay + 'ms';
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); }
    }, { threshold: .15 });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return ref;
}

export function Reveal({ as: T = 'div', delay = 0, className = '', children, ...p }) {
  const ref = useReveal(delay);
  return <T ref={ref} className={`reveal ${className}`} {...p}>{children}</T>;
}

export function useScrollY() {
  const [s, set] = useState({ y: 0, pct: 0 });
  useEffect(() => {
    const f = () => set({ y: scrollY, pct: scrollY / Math.max(1, document.body.scrollHeight - innerHeight) * 100 });
    f(); addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  return s;
}

export function Counter({ to, suffix = '' }) {
  const ref = useRef(null); const [v, setV] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = t => { const p = Math.min((t - t0) / 1800, 1); setV(Math.round(to * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    io.observe(ref.current); return () => io.disconnect();
  }, [to]);
  return <b ref={ref}>{v.toLocaleString('en-IN')}{suffix}</b>;
}
