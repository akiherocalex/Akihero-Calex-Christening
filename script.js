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
/* ===== Futuristic effects, reveal, music ===== */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // scroll reveal
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });

  // particle network canvas
  const cv = document.getElementById('fx');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d'); let W, H, pts = [];
    const mouse = { x: -999, y: -999 };
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * d; H = cv.height = innerHeight * d; cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'; ctx.setTransform(d,0,0,d,0,0); W = innerWidth; H = innerHeight;
      const n = Math.min(90, Math.floor(W * H / 16000)); pts = Array.from({ length: n }, () => ({ x: Math.random()*W, y: Math.random()*H, vx: (Math.random()-.5)*.4, vy: (Math.random()-.5)*.4, r: Math.random()*1.8+.6, s: Math.random()<.2 })); };
    size(); addEventListener('resize', size);
    addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
    (function loop() {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 120) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = p.s ? 'rgba(197,166,255,.9)' : 'rgba(92,225,255,.8)'; ctx.shadowColor = '#5CE1FF'; ctx.shadowBlur = 10; ctx.fill();
      }
      ctx.shadowBlur = 0;
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x-b.x, a.y-b.y);
        if (d < 130) { ctx.strokeStyle = `rgba(92,225,255,${.18 * (1 - d/130)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }
      }
      requestAnimationFrame(loop);
    })();
  }

  // cursor glow + 3D tilt on hero photo
  const glow = document.querySelector('.cursor-glow');
  addEventListener('pointermove', e => { if (glow) { glow.style.opacity = 1; glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; } });
  const frame = document.querySelector('.photo-frame');
  if (frame && !reduce) {
    const box = frame.parentElement;
    box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; frame.style.animation = 'none'; frame.style.transform = `rotateY(${x*14}deg) rotateX(${-y*14}deg)`; });
    box.addEventListener('pointerleave', () => { frame.style.transform = ''; frame.style.animation = ''; });
  }

  // music: try autoplay; if the browser blocks it, show an "Enter" splash (a tap starts it)
  const bgm = document.getElementById('bgm'), btn = document.getElementById('musicBtn'), splash = document.getElementById('enter'), enterBtn = document.getElementById('enterBtn');
  if (!bgm) return;
  bgm.volume = 0;
  const setUI = on => { btn.classList.toggle('playing', on); btn.setAttribute('aria-pressed', String(on)); };
  const fade = (to, ms = 1800) => { const from = bgm.volume, t0 = performance.now(); (function s(t) { const k = Math.min(1, (t - t0) / ms); bgm.volume = from + (to - from) * k; if (k < 1) requestAnimationFrame(s); })(t0); };
  const start = () => bgm.play().then(() => { setUI(true); fade(.7); splash.classList.add('out'); setTimeout(() => splash.hidden = true, 900); removeGestures(); return true; }).catch(() => false);
  const gestures = ['pointerdown', 'keydown', 'touchstart', 'wheel'];
  const onGesture = () => start();
  const removeGestures = () => gestures.forEach(g => removeEventListener(g, onGesture));
  start().then(ok => { if (!ok) { splash.hidden = false; gestures.forEach(g => addEventListener(g, onGesture, { passive: true })); } });
  enterBtn.addEventListener('click', e => { e.stopPropagation(); start(); });
  btn.addEventListener('click', e => { e.stopPropagation(); if (bgm.paused) { bgm.play(); setUI(true); fade(.7, 600); } else { fade(0, 400); setTimeout(() => bgm.pause(), 420); setUI(false); } });
})();
