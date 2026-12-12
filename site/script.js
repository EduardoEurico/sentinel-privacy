// ── NAVBAR: destaca link ativo conforme scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function highlightNav() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 70;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#76FF03';
    }
  });
}

// ── NAVBAR: fundo ao rolar ──
const navbar = document.querySelector('.navbar');

function handleNavbarScroll() {
  if (window.scrollY > 10) {
    navbar.style.background = 'rgba(5, 6, 8, 0.95)';
    navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,0.5)';
  } else {
    navbar.style.background = 'rgba(5, 6, 8, 0.82)';
    navbar.style.boxShadow = 'none';
  }
}

// ── FADE-IN ao rolar ──
const fadeEls = document.querySelectorAll(
  '.step, .feature-card, .benefit-item, .team-chip, .hero-content, .hero-image'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

function handleFadeIn() {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}

// ── SMOOTH SCROLL para links internos ──
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// ── MENU HAMBÚRGUER (mobile) ──
const navToggle = document.getElementById('nav-toggle');
const navLinksEl = document.querySelector('.nav-links');

if (navToggle && navLinksEl) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinksEl.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Fecha o menu ao escolher uma seção
  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ── LIGHTBOX: amplia as imagens dos diagramas/telas ──
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}

if (lightbox) {
  document.querySelectorAll('.placeholder-img img, .feature-img img').forEach(img => {
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
  lightboxClose.addEventListener('click', closeLightbox);
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
}

// ── EVENT LISTENERS ──
window.addEventListener('scroll', () => {
  highlightNav();
  handleNavbarScroll();
  handleFadeIn();
});

// Roda ao carregar para elementos já visíveis
window.addEventListener('load', () => {
  handleFadeIn();
  handleNavbarScroll();
});
