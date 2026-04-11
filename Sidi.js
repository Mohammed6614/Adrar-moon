const body = document.body;
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.main-nav a');
const sections = document.querySelectorAll('.section');
const revealables = document.querySelectorAll('.reveal');
const scrollTopButton = document.querySelector('.scroll-top');
const themeToggle = document.querySelector('.theme-toggle');

const storedTheme = localStorage.getItem('sidiTheme') || 'dark';

function applyTheme(theme) {
  body.classList.toggle('light-theme', theme === 'light');
  themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
  themeToggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  localStorage.setItem('sidiTheme', theme);
}

function animateCounter(counter) {
  const target = Number(counter.dataset.target) || 0;
  if (counter.dataset.animated || target === 0) return;
  counter.dataset.animated = 'true';
  let current = 0;
  const duration = 650;
  const step = Math.max(10, Math.floor(duration / target));
  const interval = setInterval(() => {
    current += 1;
    counter.textContent = current.toString().padStart(2, '0');
    if (current >= target) {
      counter.textContent = target.toString().padStart(2, '0');
      clearInterval(interval);
    }
  }, step);
}

navToggle?.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

themeToggle?.addEventListener('click', () => {
  const nextTheme = body.classList.contains('light-theme') ? 'dark' : 'light';
  applyTheme(nextTheme);
});

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    if (!targetId) return;
    document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    mainNav.classList.remove('open');
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        const counter = entry.target.querySelector('.section-idx');
        if (counter) animateCounter(counter);
      }
    });
  },
  {
    rootMargin: '0px 0px -12% 0px',
    threshold: 0.16,
  }
);

revealables.forEach((item) => observer.observe(item));

window.addEventListener('scroll', () => {
  const offset = window.pageYOffset;
  if (offset > 420) {
    scrollTopButton.classList.add('visible');
  } else {
    scrollTopButton.classList.remove('visible');
  }

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    if (sectionId && offset >= sectionTop && offset < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
      });
    }
  });
});

scrollTopButton?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

applyTheme(storedTheme);
