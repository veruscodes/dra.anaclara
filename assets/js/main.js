// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const revealPage = () => {
  document.body.classList.add('is-ready');
  document.body.classList.remove('is-loading');
};

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealPage();
} else {
  window.addEventListener('load', () => {
    window.setTimeout(revealPage, 1100);
  });
}

const header = document.querySelector('.header');
const headerToggle = document.querySelector('.header__toggle');
const headerNavLinks = document.querySelectorAll('.header__nav a');

const closeMenu = () => {
  header?.classList.remove('menu-open');
  headerToggle?.setAttribute('aria-expanded', 'false');
};

headerToggle?.addEventListener('click', () => {
  const isOpen = header?.classList.toggle('menu-open');
  headerToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

headerNavLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    closeMenu();
  }
});

// Voltar ao topo
const toTopBtn = document.querySelector('.to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    toTopBtn?.classList.add('visible');
  } else {
    toTopBtn?.classList.remove('visible');
  }
});
