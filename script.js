// ── Bootstrap Tooltips Init ──
document.addEventListener('DOMContentLoaded', () => {
  const tooltipEls = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipEls.forEach(el => new bootstrap.Tooltip(el));
});

// ── Side nav config ──
const sections = [
  { id: 'home',     label: 'About' },
  { id: 'skills',   label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact',  label: 'Contact' },
];

// Build side nav
const sideNav = document.getElementById('sideNav');
sections.forEach((sec, i) => {
  const item = document.createElement('div');
  item.className = 'side-nav-item';
  item.dataset.target = sec.id;
  item.innerHTML = `<div class="dot"><span class="dot-label">${sec.label}</span></div>`;
  item.addEventListener('click', () =>
    document.getElementById(sec.id).scrollIntoView({ behavior: 'smooth' })
  );
  sideNav.appendChild(item);

  if (i < sections.length - 1) {
    const line = document.createElement('div');
    line.className = 'side-nav-line';
    sideNav.appendChild(line);
  }
});

// Active state
const topLinks = document.querySelectorAll('.nav-links a');

function updateActive() {
  let current = sections[0].id;
  sections.forEach(sec => {
    const el = document.getElementById(sec.id);
    if (el && window.scrollY >= el.offsetTop - window.innerHeight * 0.45) {
      current = sec.id;
    }
  });

  document.querySelectorAll('.side-nav-item').forEach(item =>
    item.classList.toggle('active', item.dataset.target === current)
  );
  topLinks.forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === '#' + current)
  );
}

window.addEventListener('scroll', updateActive, { passive: true });
updateActive();

// Reveal on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .project').forEach(el => observer.observe(el));

// Animate progress bars when skills section enters view
const progressObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.progress-bar').forEach(bar => {
        const w = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => { bar.style.transition = 'width 1s ease'; bar.style.width = w; }, 100);
      });
    }
  });
}, { threshold: 0.2 });

const skillSection = document.getElementById('skills');
if (skillSection) progressObserver.observe(skillSection);