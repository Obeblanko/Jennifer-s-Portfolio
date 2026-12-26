const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const paletteButton = document.querySelector('.palette-button');
const heroArt = document.querySelector('.hero-art');
const progressBar = document.querySelector('.scroll-progress');
const year = document.querySelector('#current-year');
const navLinks = [...document.querySelectorAll('.main-nav a')];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const savedTheme = localStorage.getItem('jennifer-portfolio-theme');
if (savedTheme === 'dark' || savedTheme === 'light') {
  root.dataset.theme = savedTheme;
}
themeToggle.setAttribute(
  'aria-label',
  `Switch to ${root.dataset.theme === 'dark' ? 'light' : 'dark'} theme`,
);

themeToggle.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = nextTheme;
  themeToggle.setAttribute('aria-label', `Switch to ${nextTheme === 'dark' ? 'light' : 'dark'} theme`);
  localStorage.setItem('jennifer-portfolio-theme', nextTheme);
});

paletteButton.addEventListener('click', () => {
  const nextPalette = (Number(heroArt.dataset.palette) + 1) % 4;
  heroArt.dataset.palette = String(nextPalette);
});

year.textContent = String(new Date().getFullYear());

const updateProgress = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
};

updateProgress();
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const activeLink = navLinks.find((link) => link.hash === `#${entry.target.id}`);
        navLinks.forEach((link) => link.removeAttribute('aria-current'));
        activeLink?.setAttribute('aria-current', 'location');
      }
    });
  }, { rootMargin: '-25% 0px -65% 0px' });

  sections.forEach((section) => navObserver.observe(section));
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
}
