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