// Mobile Navigation Toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  toggle.textContent = isOpen ? '×' : '☰';
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '☰';
}));

document.getElementById('year').textContent = new Date().getFullYear();

// Sticky Header & Active Section Highlighting
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('[data-nav]');
const sections = document.querySelectorAll('main section[id]');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);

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
if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(copyBtn.dataset.email).then(() => {
      const original = copyBtn.textContent;
      copyBtn.textContent = '✓ Copied to clipboard';
      setTimeout(() => { copyBtn.textContent = original; }, 2200);
    });
  });
}

// ==========================================
// PROJECT PHOTO GALLERY DATA
// ==========================================
const projectsData = {
  protego: {
    kicker: '01 / AI SAFETY & EDGE AUDIO · 3RD PLACE COMSATS CAREER EXPO',
    title: 'Protego — AI Women Safety App',
    desc: 'A multi-modal Android safety companion designed for rapid, hands-free emergency response and contextual support.',
    highlights: [
      'On-device wake-word trigger powered by Picovoice Porcupine + Voice Activity Detection (VAD) for zero-touch SOS activation.',
      'Real-time GPS telemetry and automated SMS/call dispatch via Twilio API.',
      'Fine-tuned BERT sentiment classifier and domain-grounded RAG chatbot for safety guidance.'
    ],
    tags: ['Flutter', 'BERT', 'RAG', 'Picovoice Porcupine', 'VAD', 'Twilio'],
    links: [
      { label: 'Watch Demo Video ↗', url: 'https://drive.google.com/file/d/1QYQXorVkRE7aI8alfyBQEQKGJ6nh0Gb1/view?usp=sharing' }
    ],
    images: [
      { src: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 1 — SOS Dashboard & Live GPS Guardian' },
      { src: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 2 — Voice Wake-Word & Acoustic Detection' },
      { src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 3 — RAG Safety Assistant & Sentiment Engine' }
    ]
  },
  brandforge: {
    kicker: '02 / GENERATIVE AI PLATFORM · 3RD PLACE HEC NATIONAL HACKATHON',
    title: 'BrandForge AI',
    desc: 'Led a 4-member engineering team to build an AI brand-launch platform tailored for Pakistani founders—ranking 3rd out of 173 teams nationwide.',
    highlights: [
      'Architected a high-throughput FastAPI backend orchestrating multi-prompt chains via OpenRouter.',
      'Generated localized brand identities, competitive positioning, and launch roadmaps in seconds.',
      'Built an interactive Next.js studio interface for iterative brand refinement.'
    ],
    tags: ['FastAPI', 'Next.js', 'OpenRouter', 'Prompt Engineering'],
    links: [
      { label: 'Live Demo ↗', url: 'https://brandforgeai.vercel.app' },
      { label: 'GitHub Repo ↗', url: 'https://github.com/khush-bakht/brandforge-ai' }
    ],
    images: [
      { src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 1 — Brand Strategy Generator Studio' },
      { src: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 2 — Visual Identity & Messaging Playbook' },
      { src: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 3 — Market Positioning Canvas' }
    ]
  },
  smartassistant: {
    kicker: '03 / CONVERSATIONAL AUTOMATION · CMIT INTERNSHIP',
    title: 'Smart WhatsApp Assistant',
    desc: 'Production WhatsApp conversational agent capable of understanding user intent, maintaining multi-turn memory, and executing automated workflows.',
    highlights: [
      'Connected Meta WhatsApp Business API to n8n webhook pipelines for sub-second message routing.',
      'Integrated OpenAI function calling with Supabase PostgreSQL for structured booking and CRM updates.',
      'Implemented fallback guardrails and session state persistence.'
    ],
    tags: ['n8n', 'OpenAI API', 'WhatsApp Business API', 'Supabase'],
    links: [],
    images: [
      { src: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 1 — Conversational WhatsApp Flow' },
      { src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 2 — n8n Automation & Supabase Logs' }
    ]
  },
  marketlens: {
    kicker: '04 / AUTONOMOUS RESEARCH PLATFORM · CMIT INTERNSHIP',
    title: 'MarketLens',
    desc: 'An end-to-end competitive intelligence tool that automates web scraping, extracts pricing and positioning signals, and delivers executive recommendations.',
    highlights: [
      'Orchestrated Apify actors inside n8n to continuously monitor competitor web pages and social feeds.',
      'Synthesized unstructured scraped data into structured comparative matrices using OpenAI.',
      'Delivered an interactive React dashboard for side-by-side benchmarking.'
    ],
    tags: ['Apify', 'n8n', 'OpenAI API', 'React'],
    links: [],
    images: [
      { src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 1 — Competitor Landscape Dashboard' },
      { src: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 2 — Automated SWOT & Signal Extraction' },
      { src: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 3 — Strategic Recommendations Feed' }
    ]
  },
  stereovision: {
    kicker: '05 / COMPUTER VISION & SPATIAL PERCEPTION',
    title: 'Vehicle Depth Estimation via Stereo Vision',
    desc: 'Computer vision pipeline combining deep object detection with epipolar geometry to estimate real-world metric distances to surrounding vehicles.',
    highlights: [
      'Trained and calibrated YOLOv5 for high-accuracy multi-class vehicle detection across varying road conditions.',
      'Computed binocular disparity maps using OpenCV stereo block matching.',
      'Converted pixel disparity into real-world distance readings (meters) for collision awareness.'
    ],
    tags: ['YOLOv5', 'OpenCV', 'Stereo Vision', 'Python'],
    links: [],
    images: [
      { src: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 1 — YOLOv5 Bounding Boxes + Distance Overlay' },
      { src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80', caption: 'Screen 2 — Stereo Disparity Depth Map Visualization' }
    ]
  }
};

// ==========================================
// CERTIFICATES DATA
// ==========================================
const certsData = {
  coursera: {
    issuer: 'DEEPLEARNING.AI · COURSERA VERIFIED',
    title: 'Generative AI with Large Language Models',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
    verifyUrl: 'https://www.coursera.org/verify/94O0W2EAA23Q'
  },
  hec: {
    issuer: 'IDEAGIST · HEC PAKISTAN TRAINING PROGRAM',
    title: 'HEC Generative AI Training Program',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80',
    verifyUrl: 'https://quiz.ideagist.com/ideagist-certificate/?cert_hash=35d54f0fbf6f1271'
  }
};

// Gallery Modal Controller
const modal = document.getElementById('galleryModal');
const galleryImage = document.getElementById('galleryImage');
const galleryCaption = document.getElementById('galleryCaption');
const galleryCounter = document.getElementById('galleryCounter');
const galleryThumbs = document.getElementById('galleryThumbs');
const modalKicker = document.getElementById('modalKicker');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalBullets = document.getElementById('modalBullets');
const modalTags = document.getElementById('modalTags');
const modalLinks = document.getElementById('modalLinks');

let activeProject = null;
let currentSlide = 0;

function renderSlide(index) {
  if (!activeProject) return;
  const total = activeProject.images.length;
  currentSlide = (index + total) % total;
  const slide = activeProject.images[currentSlide];

  galleryImage.src = slide.src;
  galleryCaption.textContent = slide.caption;
  galleryCounter.textContent = `${currentSlide + 1} / ${total}`;

  galleryThumbs.querySelectorAll('button').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === currentSlide);
  });
}

function openProjectModal(projectKey) {
  const data = projectsData[projectKey];
  if (!data) return;

  activeProject = data;
  currentSlide = 0;

  modalKicker.textContent = data.kicker;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.desc;

  modalBullets.innerHTML = data.highlights.map(item => `<li>${item}</li>`).join('');
  modalTags.innerHTML = data.tags.map(tag => `<span>${tag}</span>`).join('');
  modalLinks.innerHTML = data.links.map(l => `<a class="button button-filled" href="${l.url}" target="_blank" rel="noreferrer">${l.label}</a>`).join('');

  galleryThumbs.innerHTML = data.images.map((img, idx) => `
    <button type="button" class="${idx === 0 ? 'active' : ''}" aria-label="View slide ${idx + 1}">
      <img src="${img.src}" alt="" />
    </button>
  `).join('');

  galleryThumbs.querySelectorAll('button').forEach((btn, idx) => {
    btn.addEventListener('click', () => renderSlide(idx));
  });

  renderSlide(0);
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-project]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openProjectModal(btn.dataset.openProject);
  });
});

document.querySelectorAll('.project-visual').forEach(visual => {
  visual.addEventListener('click', () => {
    const key = visual.closest('.project-card').dataset.project;
    openProjectModal(key);
  });
});

document.getElementById('galleryPrev').addEventListener('click', () => renderSlide(currentSlide - 1));
document.getElementById('galleryNext').addEventListener('click', () => renderSlide(currentSlide + 1));
document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeProjectModal));

// Certificate Modal Controller
const certModal = document.getElementById('certModal');
const certModalIssuer = document.getElementById('certModalIssuer');
const certModalTitle = document.getElementById('certModalTitle');
const certModalImage = document.getElementById('certModalImage');
const certModalAction = document.getElementById('certModalAction');

function openCertModal(certKey) {
  const cert = certsData[certKey];
  if (!cert) return;

  certModalIssuer.textContent = cert.issuer;
  certModalTitle.textContent = cert.title;
  certModalImage.src = cert.image;
  certModalAction.innerHTML = `<a class="button button-filled" href="${cert.verifyUrl}" target="_blank" rel="noreferrer">Verify Credential Online ↗</a>`;

  certModal.classList.add('is-open');
  certModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  certModal.classList.remove('is-open');
  certModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.cert-modal-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    openCertModal(btn.dataset.certKey);
  });
});

document.querySelectorAll('[data-close-cert-modal]').forEach(el => {
  el.addEventListener('click', closeCertModal);
});

// Global Esc and Arrow Key Handling
document.addEventListener('keydown', (e) => {
  if (modal.classList.contains('is-open')) {
    if (e.key === 'Escape') closeProjectModal();
    if (e.key === 'ArrowLeft') renderSlide(currentSlide - 1);
    if (e.key === 'ArrowRight') renderSlide(currentSlide + 1);
  }
  if (certModal.classList.contains('is-open') && e.key === 'Escape') {
    closeCertModal();
  }
});