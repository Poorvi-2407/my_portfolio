// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Terminal boot-sequence typing effect
function typeLines() {
  const lines = document.querySelectorAll('.term-line');
  let delay = 0;
  lines.forEach((line, i) => {
    const text = line.getAttribute('data-text');
    line.textContent = '';
    line.style.borderRight = '2px solid var(--teal)';
    setTimeout(() => {
      let idx = 0;
      const interval = setInterval(() => {
        line.textContent = text.slice(0, idx + 1);
        idx++;
        if (idx === text.length) {
          clearInterval(interval);
          if (i === lines.length - 1) {
            line.style.animation = 'blink 1s step-end infinite';
          } else {
            line.style.borderRight = 'none';
          }
        }
      }, 22);
    }, delay);
    delay += text.length * 22 + 220;
  });
}

// Highlight the active circuit node as sections scroll into view
function observeSections() {
  const sections = document.querySelectorAll('.hero, .module-section');
  if (!('IntersectionObserver' in window)) {
    sections.forEach((section) => section.classList.add('in-view'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('in-view', entry.isIntersecting);
    });
  }, { threshold: 0.3 });
  sections.forEach((section) => observer.observe(section));
}

// Mobile nav toggle
function initNavToggle() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('siteNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  typeLines();
  observeSections();
  initNavToggle();
});
