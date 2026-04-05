/* =====================================================
   TourBerry — Main JS
   ui-ux-pro-max: animation, a11y, interaction
===================================================== */

// ─── NAV: scroll glass effect + burger ───────────────
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav__links');

function updateNav() {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}
updateNav();
window.addEventListener('scroll', updateNav, { passive: true });

burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// Close menu on nav link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// ─── HERO: trigger scale animation after load ────────
window.addEventListener('load', () => {
  document.querySelector('.hero')?.classList.add('loaded');
});

// ─── REVEAL: IntersectionObserver ────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── STATS: animated counter ─────────────────────────
function animateCounter(el, target, duration = 1600) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target).toLocaleString('ru-RU');
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.stat__num[data-count]').forEach(el => {
  el.textContent = '0';
  counterObserver.observe(el);
});

// ─── CONTACT FORM: loading + success ─────────────────
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    if (!name || !phone) {
      if (!name) highlightError(form.name);
      if (!phone) highlightError(form.phone);
      return;
    }

    // Loading state
    submitBtn.classList.add('btn--loading');
    submitBtn.disabled = true;

    // Simulate API call
    await new Promise(r => setTimeout(r, 1400));

    // Success
    submitBtn.classList.remove('btn--loading');
    form.reset();
    formSuccess.hidden = false;
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Re-enable after delay
    setTimeout(() => {
      submitBtn.disabled = false;
    }, 3000);
  });
}

function highlightError(input) {
  input.style.borderColor = '#EF4444';
  input.focus();
  input.addEventListener('input', () => {
    input.style.borderColor = '';
  }, { once: true });
}

// ─── SMOOTH SCROLL for nav links ─────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h'), 10) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - navH - 16;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
