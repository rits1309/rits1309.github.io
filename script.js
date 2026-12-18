(() => {
  const EMAIL = 'ritu.dutta1309@gmail.com';

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Copy email button
  const copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const original = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(EMAIL);
        copyBtn.textContent = 'Copied!';
      } catch {
        copyBtn.textContent = 'Copy failed';
      }
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 1800);
    });
  }

  // Contact form: open a Gmail compose window (the site is static, so there is no server to post to)
  const form = document.getElementById('contact-form');
  const mailtoFallback = document.getElementById('mailto-fallback');

  function buildMessage() {
    const data = new FormData(form);
    return {
      subject: `Project enquiry: ${data.get('type')}`,
      body: [
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Looking for: ${data.get('type')}`,
        '',
        String(data.get('message')),
      ].join('\n'),
    };
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const { subject, body } = buildMessage();
      const gmailUrl =
        'https://mail.google.com/mail/?view=cm&fs=1' +
        `&to=${encodeURIComponent(EMAIL)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, '_blank', 'noopener');
    });
  }

  // "Use another email app" link: same message through the default mail app
  if (form && mailtoFallback) {
    mailtoFallback.addEventListener('click', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const { subject, body } = buildMessage();
      window.location.href =
        `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  // Scroll reveal (skipped when the visitor prefers reduced motion)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll(
    '.service, .work-card, .step, .package, .trust-card, .pillar, .faq, .stat'
  );
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }
})();
