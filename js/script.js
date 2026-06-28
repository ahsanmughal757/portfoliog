  // ── THEME TOGGLE ────────────────────────
  const root     = document.documentElement;
  const btn      = document.getElementById('themeToggle');
  const icon     = document.getElementById('themeIcon');
  const label    = document.getElementById('themeLabel');

  let isDark = true;

  btn.addEventListener('click', () => {
    isDark = !isDark;
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    icon.textContent  = isDark ? '☀️' : '🌙';
    label.textContent = isDark ? 'Light' : 'Dark';
  });

  // ── SCROLL REVEAL ───────────────────────
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));

  // ── SKILL TAG INTERACTION ───────────────
  document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      document.querySelectorAll('.skill-tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
    });
  });

  // ── CONTACT SEND ────────────────────────
  function handleSend() {
    const btn = event.currentTarget;
    btn.textContent = '✓ Sent!';
    btn.style.background = '#22c55e';
    setTimeout(() => {
      btn.innerHTML = `Send message <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2L11 13M22 2L15 22 11 13 2 9 22 2z"/></svg>`;
      btn.style.background = '';
    }, 3000);
  }

  // ── SMOOTH NAV ──────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ── PARALLAX MESH ───────────────────────
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    document.querySelector('.mesh').style.transform = `translateY(${y * 0.3}px)`;
  }, { passive: true });
