(() => {
  const eventDate = new Date('2026-12-06T11:00:00+08:00').getTime();
  const fields = ['days','hours','minutes','seconds'];
  const pad = n => String(n).padStart(2,'0');
  function updateCountdown() {
    const now = Date.now();
    let remaining = Math.max(0, eventDate - now);
    const values = [
      Math.floor(remaining / 86400000),
      Math.floor((remaining % 86400000) / 3600000),
      Math.floor((remaining % 3600000) / 60000),
      Math.floor((remaining % 60000) / 1000)
    ];
    fields.forEach((id, i) => {
      const node = document.getElementById(id);
      if (node) node.textContent = i === 0 ? String(values[i]) : pad(values[i]);
    });
    if (remaining === 0) {
      const label = document.querySelector('.countdown-label strong');
      if (label) label.innerHTML = 'Today is Akihero’s<br>special day!';
    }
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }));
  }
})();

(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---- music + entry gate ---- */
  const bgm = document.getElementById('bgm'), gate = document.getElementById('gate'), btn = document.getElementById('music');
  const bars = btn ? [...btn.querySelectorAll('i')] : [];
  let userPaused = false;
  bgm.volume = 0.55;
  const sync = () => { const on = !bgm.paused; btn.setAttribute('aria-pressed', on); btn.setAttribute('aria-label', on ? 'Pause music' : 'Play music'); };
  const start = () => bgm.play().then(() => { gate.classList.add('gone'); sync(); }).catch(() => {});
  start();                                              // try true autoplay first (works if the browser allows it)
  document.getElementById('enter').addEventListener('click', start);  // otherwise the tap-to-enter gate starts it
  btn.addEventListener('click', () => { if (bgm.paused) { userPaused = false; bgm.play(); } else { userPaused = true; bgm.pause(); } sync(); });
  bgm.addEventListener('play', sync); bgm.addEventListener('pause', sync);
  document.addEventListener('visibilitychange', () => { if (document.hidden) bgm.pause(); else if (!userPaused && gate.classList.contains('gone')) bgm.play().catch(() => {}); });
  let t = 0;
  (function eq() { t += 0.12; bars.forEach((b, i) => { b.style.height = bgm.paused ? '5px' : (6 + 14 * Math.abs(Math.sin(t * (1 + i * .45) + i))) + 'px'; }); requestAnimationFrame(eq); })();

  /* ---- starfield with shooting stars ---- */
  const cv = document.getElementById('stars'), cx = cv.getContext('2d');
  let W, H, stars = [], shoot = null, my = 0;
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; stars = Array.from({ length: Math.min(160, W / 8) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.5 + .3, s: Math.random() * .25 + .05, p: Math.random() * 6 })); };
  size(); addEventListener('resize', size);
  addEventListener('scroll', () => { my = scrollY; }, { passive: true });
  (function draw(ts) {
    cx.clearRect(0, 0, W, H);
    stars.forEach(s => { if (!reduce) s.y -= s.s * .3; if (s.y < -2) s.y = H + 2; const a = .35 + .65 * Math.abs(Math.sin(ts / 900 + s.p)); cx.fillStyle = `rgba(190,235,255,${a})`; cx.beginPath(); cx.arc(s.x, (s.y - my * s.s * .2 + H * 3) % H, s.r, 0, 7); cx.fill(); });
    if (!reduce && !shoot && Math.random() < .004) shoot = { x: Math.random() * W, y: Math.random() * H * .4, l: 0 };
    if (shoot) { const g = cx.createLinearGradient(shoot.x, shoot.y, shoot.x - 120, shoot.y - 60); g.addColorStop(0, 'rgba(125,243,255,.9)'); g.addColorStop(1, 'transparent'); cx.strokeStyle = g; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(shoot.x, shoot.y); cx.lineTo(shoot.x - 120, shoot.y - 60); cx.stroke(); shoot.x += 14; shoot.y += 7; if (shoot.x > W + 150) shoot = null; }
    requestAnimationFrame(draw);
  })(0);

  /* ---- cursor glow, 3D tilt, scroll reveal ---- */
  const glow = document.querySelector('.glow');
  addEventListener('pointermove', e => { glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; });
  if (!reduce) document.querySelectorAll('.event-card,.intro-photo,.gallery figure').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateZ(6px)`; });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll('.intro-content,.intro-photo,.event-card,.sponsor-column,.gallery figure,.quote-section p,.closing-section>*').forEach(el => { el.classList.add('rv'); io.observe(el); });
})();
