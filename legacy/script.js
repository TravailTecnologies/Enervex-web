(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');

  /* nav + progress */
  const nav = $('#nav'), prog = $('#progress');
  addEventListener('scroll', () => {
    nav.classList.toggle('solid', scrollY > 40);
    prog.style.width = (scrollY / (document.body.scrollHeight - innerHeight) * 100) + '%';
  }, { passive: true });
  $('#burger').onclick = () => $('#menu').classList.toggle('open');
  $$('#menu a').forEach(a => a.onclick = () => $('#menu').classList.remove('open'));
  $('#yr').textContent = new Date().getFullYear();

  /* reveal on scroll + counters */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    $$('[data-count]', e.target).forEach(count);
  }), { threshold: .15 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });
  function count(el) {
    const to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / 1800, 1), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
      el.textContent = v.toLocaleString('en-IN') + suf;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  /* 3D tilt on cards */
  $$('.tilt').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-6px)`;
    });
    c.addEventListener('mouseleave', () => c.style.transform = '');
  });

  /* subsidy tabs */
  $$('.tabs button').forEach(b => b.onclick = () => {
    $$('.tabs button').forEach(x => x.classList.toggle('on', x === b));
    $$('.panel').forEach(p => p.classList.toggle('on', p.id === b.dataset.tab));
  });

  /* hero canvas: drifting energy particles + sun rays */
  const cv = $('#bg'), cx = cv.getContext('2d');
  let W, H, ps = [];
  const resize = () => {
    W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight;
    ps = Array.from({ length: Math.min(90, W / 14) }, () => ({ x: Math.random() * W, y: Math.random() * H, v: .2 + Math.random() * .6, r: 1 + Math.random() * 2, a: Math.random() * 6 }));
  };
  resize(); addEventListener('resize', resize);
  let mx = W * .7, my = H * .3;
  addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function draw(t = 0) {
    cx.clearRect(0, 0, W, H);
    ps.forEach(p => {
      p.y -= p.v; p.x += Math.sin(t / 1500 + p.a) * .3;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      const d = Math.hypot(p.x - mx, p.y - my), g = Math.max(0, 1 - d / 200);
      cx.fillStyle = `rgba(${g > 0 ? '255,184,0' : '25,211,122'},${.25 + g * .6})`;
      cx.beginPath(); cx.arc(p.x, p.y, p.r + g * 2, 0, 6.3); cx.fill();
    });
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
      const a = ps[i], b = ps[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 110) { cx.strokeStyle = `rgba(25,211,122,${.12 * (1 - d / 110)})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
    }
    requestAnimationFrame(draw);
  })();

  /* calculator */
  const bill = $('#bill'), ct = $('#ctype');
  function calc() {
    const b = +bill.value, type = ct.value, rate = type === 'com' ? 9 : 7;
    $('#billVal').textContent = inr(b);
    const units = b / rate;                       // monthly units
    let kw = Math.max(1, Math.round(units / 120)); // ~4 units/kW/day
    kw = Math.min(kw, type === 'com' ? 500 : 10);
    const cost = kw * (type === 'com' ? 52000 : 60000);
    let cen = 0, st = 0;
    if (type !== 'com') {
      cen = Math.min(kw, 2) * 30000 + (kw > 2 ? Math.min(kw, 3) - 2 : 0) * 18000;
      if (type === 'res' && kw <= 3) st = 20000;
    }
    const net = cost - cen - st, save = kw * 120 * 12 * rate * .95, pay = net / save;
    $('#rKw').textContent = kw + ' kW';
    $('#rCost').textContent = inr(cost);
    $('#rCen').textContent = cen ? '− ' + inr(cen) : 'Not applicable';
    $('#rSt').textContent = st ? '− ' + inr(st) : '—';
    $('#rNet').textContent = inr(net);
    $('#rSave').textContent = inr(save);
    $('#rPay').textContent = pay.toFixed(1) + ' years';
    $('#rCo2').textContent = Math.round(kw * 120 * 12 * .82 / 1000 * 10) / 10 + ' tonnes';
    $('#payBar').style.width = Math.max(8, 100 - pay * 12) + '%';
  }
  bill.oninput = ct.onchange = calc; calc();

  /* map data: [name, lat, lon, region, major] */
  const TN = [
    ['Chennai', 13.08, 80.27, 'North', 1], ['Tiruvallur', 13.14, 79.91, 'North'], ['Kanchipuram', 12.83, 79.70, 'North'],
    ['Vellore', 12.92, 79.13, 'North', 1], ['Tiruvannamalai', 12.23, 79.07, 'North'], ['Villupuram', 11.94, 79.49, 'North'],
    ['Cuddalore', 11.75, 79.77, 'North'], ['Krishnagiri', 12.52, 78.21, 'West'], ['Hosur', 12.74, 77.83, 'West'],
    ['Dharmapuri', 12.13, 78.16, 'West'], ['Salem', 11.66, 78.15, 'West', 1], ['Namakkal', 11.22, 78.17, 'West'],
    ['Erode', 11.34, 77.72, 'West'], ['Tiruppur', 11.11, 77.34, 'West'], ['Coimbatore', 11.02, 76.96, 'West', 1],
    ['Ooty (Nilgiris)', 11.41, 76.70, 'West'], ['Karur', 10.96, 78.08, 'Central'], ['Tiruchirappalli', 10.79, 78.70, 'Central', 1],
    ['Thanjavur', 10.79, 79.14, 'Central'], ['Pudukkottai', 10.38, 78.82, 'Central'], ['Nagapattinam', 10.77, 79.84, 'Central'],
    ['Dindigul', 10.37, 77.98, 'South'], ['Madurai', 9.92, 78.12, 'South', 1], ['Theni', 10.01, 77.48, 'South'],
    ['Karaikudi', 10.07, 78.78, 'South'], ['Virudhunagar', 9.59, 77.96, 'South'], ['Ramanathapuram', 9.37, 78.83, 'South'],
    ['Thoothukudi', 8.76, 78.13, 'South'], ['Tirunelveli', 8.73, 77.70, 'South', 1], ['Tenkasi', 8.96, 77.31, 'South'],
    ['Nagercoil (Kanyakumari)', 8.18, 77.43, 'South']
  ];
  const IN = [
    ['Delhi NCR', 28.61, 77.21, 'North', 1], ['Chandigarh', 30.73, 76.78, 'North'], ['Jaipur', 26.91, 75.79, 'North', 1], ['Lucknow', 26.85, 80.95, 'North'],
    ['Mumbai', 19.08, 72.88, 'West', 1], ['Pune', 18.52, 73.86, 'West'], ['Ahmedabad', 23.02, 72.57, 'West', 1], ['Surat', 21.17, 72.83, 'West'], ['Goa', 15.5, 73.83, 'West'],
    ['Bhopal', 23.26, 77.41, 'Central'], ['Indore', 22.72, 75.86, 'Central'], ['Nagpur', 21.15, 79.09, 'Central'],
    ['Kolkata', 22.57, 88.36, 'East', 1], ['Bhubaneswar', 20.3, 85.82, 'East'], ['Patna', 25.6, 85.14, 'East'], ['Guwahati', 26.14, 91.74, 'East'],
    ['Hyderabad', 17.39, 78.49, 'South', 1], ['Visakhapatnam', 17.69, 83.22, 'South'], ['Vijayawada', 16.51, 80.65, 'South'], ['Bengaluru', 12.97, 77.59, 'South', 1],
    ['Mysuru', 12.3, 76.65, 'South'], ['Kochi', 9.93, 76.27, 'South', 1], ['Thiruvananthapuram', 8.52, 76.94, 'South'], ['Puducherry', 11.93, 79.83, 'South'], ['Chennai', 13.08, 80.27, 'South', 1]
  ];
  const INDIA_OUT = [[74, 37], [77, 35.5], [79, 35], [79, 33], [78.5, 32], [80, 30.5], [81, 30], [84, 28.5], [88, 27.5], [88.2, 26.6], [89.5, 26.7], [92, 26.8], [92, 27.8], [95, 29], [97, 28], [96, 27], [95, 26], [94, 24], [93, 22.5], [92.3, 22], [91.5, 24], [90, 25.2], [89, 26], [88.5, 24.5], [89, 22], [88, 21.6], [87, 21], [86.5, 20], [85, 19.2], [83, 17.5], [82, 16.5], [80.3, 15.3], [80.2, 13], [79.8, 11.5], [79.8, 10.3], [78.5, 9.2], [77.5, 8.1], [76.5, 9], [75.7, 11.5], [74.8, 13.5], [73.8, 16], [72.9, 19], [72.8, 21], [72.6, 21.5], [70.5, 20.8], [69, 22.3], [70, 22.8], [68.3, 23.6], [68.8, 24.4], [70.5, 25], [71, 27.5], [72.5, 28.5], [74.3, 31], [74.5, 32.5], [74, 34.5]];
  const TN_OUT = [[80.3, 13.5], [80.15, 13], [79.85, 12.2], [79.8, 11.4], [79.85, 10.3], [79.3, 10.3], [79.2, 10], [78.9, 9.3], [78.2, 8.9], [77.5, 8.1], [77.3, 8.1], [77.2, 8.4], [77.3, 8.9], [77.2, 9.4], [77.3, 9.9], [77, 10.2], [76.9, 10.7], [76.6, 10.8], [76.9, 11.3], [77.1, 11.7], [77.4, 11.6], [77.8, 11.9], [78.2, 12.5], [78.2, 12.9], [78, 13.4], [78.7, 13.5], [79.3, 13.6], [79.9, 13.6]];
  const proj = {
    TN: (la, lo) => [(lo - 76) * 100 + 50, (13.9 - la) * 100 + 20],
    IN: (la, lo) => [(lo - 68) * 20 + 10, (37 - la) * 20.6 + 10]
  };

  let mode = 'TN', region = 'All';
  const svg = $('#map'), tip = $('#tip'), box = $('.mapbox');
  const NS = 'http://www.w3.org/2000/svg';
  const data = () => mode === 'TN' ? TN : IN;

  function drawMap() {
    const P = proj[mode], out = mode === 'TN' ? TN_OUT : INDIA_OUT;
    svg.innerHTML = '';
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('class', 'land');
    path.setAttribute('d', 'M' + out.map(([lo, la]) => P(la, lo).join(',')).join('L') + 'Z');
    svg.appendChild(path);
    const q = $('#search').value.trim().toLowerCase();
    data().forEach(([n, la, lo, rg, major], i) => {
      const [x, y] = P(la, lo), g = document.createElementNS(NS, 'g');
      const hit = (region === 'All' || rg === region) && (!q || n.toLowerCase().includes(q));
      g.setAttribute('class', 'pin' + (hit ? '' : ' dim'));
      g.innerHTML = `<circle class="r" cx="${x}" cy="${y}" r="3" style="animation-delay:${(i % 8) * .3}s"/><circle class="c" cx="${x}" cy="${y}" r="${major ? 5 : 3.4}"/>` +
        (major || mode === 'TN' && hit ? `<text x="${x + 8}" y="${y + 3}">${n.split(' (')[0]}</text>` : '');
      g.onmousemove = e => {
        const r = box.getBoundingClientRect();
        tip.style.left = e.clientX - r.left + 14 + 'px'; tip.style.top = e.clientY - r.top - 10 + 'px';
        tip.innerHTML = `<b>${n}</b><br>${rg} · Sales &amp; service`; tip.style.opacity = 1;
      };
      g.onmouseleave = () => tip.style.opacity = 0;
      g.onclick = () => { $('#contact').scrollIntoView(); $('#form [name=city]').value = n.split(' (')[0]; };
      svg.appendChild(g);
    });
  }

  function drawList() {
    const regs = ['All', ...new Set(data().map(d => d[3]))];
    $('#regions').innerHTML = regs.map(r => `<button class="${r === region ? 'on' : ''}">${r}</button>`).join('');
    $$('#regions button').forEach(b => b.onclick = () => { region = b.textContent; refresh(); });
    const q = $('#search').value.trim().toLowerCase();
    $('#cities').innerHTML = data().filter(d => (region === 'All' || d[3] === region) && (!q || d[0].toLowerCase().includes(q)))
      .map(d => `<li data-n="${d[0]}">${d[0]}<span>${d[3]}</span></li>`).join('') || '<li>No match. Contact us; we may still serve you.</li>';
    $$('#cities li[data-n]').forEach(li => li.onclick = () => { $('#contact').scrollIntoView(); $('#form [name=city]').value = li.dataset.n.split(' (')[0]; });
  }
  const refresh = () => { drawMap(); drawList(); };
  const setMode = m => { mode = m; region = 'All'; $('#search').value = ''; $('#mTN').classList.toggle('on', m === 'TN'); $('#mIN').classList.toggle('on', m === 'IN'); refresh(); };
  $('#mTN').onclick = () => setMode('TN'); $('#mIN').onclick = () => setMode('IN');
  $('#search').oninput = refresh;
  refresh();

  /* form (front-end only: wire to your backend / WhatsApp / email service) */
  $('#form').onsubmit = e => {
    e.preventDefault();
    $('#formMsg').textContent = 'Thank you! Our team will call you shortly.';
    e.target.reset();
  };
})();
