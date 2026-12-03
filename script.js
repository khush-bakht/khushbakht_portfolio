// Mobile Navigation Toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    toggle.textContent = isOpen ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      toggle.textContent = '☰';
    });
  });
}

// Dynamic Copyright Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Sticky Header & Active Section Highlighting
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('[data-nav]');
const sections = document.querySelectorAll('main section[id]');

window.addEventListener('scroll', () => {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }

  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 220) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

// Ambient Cursor Glow
const cursorGlow = document.querySelector('.cursor-glow');
if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('mousemove', e => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  }, { passive: true });
}

// Smooth Scroll Reveal
document.documentElement.classList.add('js-enabled');
const revealTargets = document.querySelectorAll(
  '.section-kicker, .intro-grid, .principle-card, .section-heading-row, .skill-card, .timeline-item, .project-card, .recognition-grid, .cert-card, .education-strip, .contact-content'
);

revealTargets.forEach((element, index) => {
  element.classList.add('js-reveal');
  if (element.matches('.skill-card, .principle-card, .cert-card')) {
    element.classList.add(`js-reveal-delay-${(index % 3) + 1}`);
  }
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('is-visible'));
}

// Copy Email Micro-Interaction
const copyBtn = document.getElementById('copyEmailBtn');
if (copyBtn && navigator.clipboard) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(copyBtn.dataset.email).then(() => {
      const original = copyBtn.textContent;
      copyBtn.textContent = '✓ Copied';
      setTimeout(() => { copyBtn.textContent = original; }, 2200);
    });
  });
}

// Contact Form Submission via FormSubmit
const contactForm = document.getElementById('contactForm');
const formHelperNote = document.getElementById('formHelperNote');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    if (formHelperNote) {
      formHelperNote.textContent = 'Sending your message...';
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/khushbakht502@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
          _subject: formData.get('_subject')
        })
      });
      const result = await response.json();

      if (!response.ok || !result.success || result.success === 'false') {
        throw new Error(result.message || 'The form service could not accept this message.');
      }

      contactForm.reset();
      if (formHelperNote) {
        formHelperNote.textContent = 'Thanks for reaching out. Your message has been sent.';
      }
    } catch (error) {
      console.error('Contact form submission failed:', error);
      if (formHelperNote) {
        formHelperNote.textContent = 'Your message could not be sent. Please email khushbakht502@gmail.com directly.';
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}