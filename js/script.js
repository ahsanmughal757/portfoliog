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
  function handleSend(event) {
    event.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const sendBtn = document.getElementById('send-btn');

    document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    document.querySelectorAll('.has-error').forEach(el => el.classList.remove('has-error'));

    let valid = true;
    if (!name || name.length < 2) {
      showError('name', 'Please enter your name');
      valid = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('email', 'Please enter a valid email');
      valid = false;
    }
    if (!message || message.length < 10) {
      showError('message', 'Please enter at least 10 characters');
      valid = false;
    }
    if (!valid) return;

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const bodyText =
      `New Portfolio Contact\n` +
      `═════════════════════\n\n` +
      `Name     :  ${name}\n` +
      `Email    :  ${email}\n` +
      `═════════════════════\n\n` +
      `Message:\n\n${message}\n\n` +
      `═════════════════════\n` +
      `Sent from your portfolio`;

    const mailtoUrl = `mailto:ahsanmg1998@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyText)}`;

    sendBtn.disabled = true;
    sendBtn.innerHTML = 'Opening email...';

    const fallback     = document.getElementById('contact-fallback');
    const fallbackText = document.getElementById('fallback-text');
    const mailtoLink   = document.getElementById('fallback-mailto-link');

    fallbackText.value = bodyText;
    mailtoLink.href = mailtoUrl;
    fallback.classList.add('visible');

    window.location.href = mailtoUrl;

    setTimeout(() => {
      sendBtn.disabled = false;
      sendBtn.innerHTML = `Send message <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2L11 13M22 2L15 22 11 13 2 9 22 2z"/></svg>`;
    }, 5000);
  }

  function showError(fieldId, msg) {
    document.getElementById(fieldId).classList.add('has-error');
    document.getElementById(`${fieldId}-error`).textContent = msg;
  }

  document.getElementById('copy-btn').addEventListener('click', () => {
    const text = document.getElementById('fallback-text');
    text.select();
    navigator.clipboard.writeText(text.value).then(() => {
      const copyBtn = document.getElementById('copy-btn');
      copyBtn.textContent = 'Copied!';
      setTimeout(() => { copyBtn.textContent = 'Copy to clipboard'; }, 2000);
    });
  });

  document.getElementById('dismiss-fallback').addEventListener('click', () => {
    document.getElementById('contact-fallback').classList.remove('visible');
  });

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
