/* ============================================
   SRIMAN PORTFOLIO — SCRIPT.JS
   Premium Interactions & Animations
   ============================================ */

'use strict';

/* ══════════════════════════════════════
   1. LOADER
══════════════════════════════════════ */
const loader = document.getElementById('loader');
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('done');
    document.body.style.overflow = '';
    initReveal();
    initCounters();
    initSkillBars();
  }, 1900);
});
document.body.style.overflow = 'hidden';


/* ══════════════════════════════════════
   2. CUSTOM CURSOR
══════════════════════════════════════ */
const cursor       = document.getElementById('cursor');
const cursorFollow = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let followX = 0, followY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animateFollower() {
  followX += (mouseX - followX) * 0.12;
  followY += (mouseY - followY) * 0.12;
  cursorFollow.style.left = followX + 'px';
  cursorFollow.style.top  = followY + 'px';
  requestAnimationFrame(animateFollower);
})();

// Cursor expand on interactive elements
document.querySelectorAll('a, button, .project-card, .glass-card, .tech-pill, .chip').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '14px';
    cursor.style.height = '14px';
    cursorFollow.style.width  = '56px';
    cursorFollow.style.height = '56px';
    cursorFollow.style.opacity = '.6';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '8px';
    cursor.style.height = '8px';
    cursorFollow.style.width  = '36px';
    cursorFollow.style.height = '36px';
    cursorFollow.style.opacity = '1';
  });
});


/* ══════════════════════════════════════
   3. SCROLL PROGRESS BAR
══════════════════════════════════════ */
const scrollFill = document.getElementById('scroll-fill');

function updateScrollProgress() {
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollFill.style.width = pct + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });


/* ══════════════════════════════════════
   4. NAVBAR — scrolled + active links
══════════════════════════════════════ */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled class
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  // Active section highlight
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.id;
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });

  // Back-to-top visibility
  backToTop.classList.toggle('show', window.scrollY > 600);
}, { passive: true });


/* ══════════════════════════════════════
   5. HAMBURGER / MOBILE MENU
══════════════════════════════════════ */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  }
});


/* ══════════════════════════════════════
   6. SMOOTH SCROLL (nav links)
══════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


/* ══════════════════════════════════════
   7. REVEAL ON SCROLL
══════════════════════════════════════ */
function initReveal() {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => observer.observe(el));
}


/* ══════════════════════════════════════
   8. ANIMATED COUNTERS
══════════════════════════════════════ */
function initCounters() {
  const counters = document.querySelectorAll('.counter, .stat-num');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start    = performance.now();

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}


/* ══════════════════════════════════════
   9. SKILL BARS ANIMATION
══════════════════════════════════════ */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const w = entry.target.dataset.w;
        entry.target.style.width = w + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}


/* ══════════════════════════════════════
   10. BACK TO TOP
══════════════════════════════════════ */
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ══════════════════════════════════════
   11. CONTACT FORM
══════════════════════════════════════ */
const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const btn = contactForm.querySelector('button[type="submit"]');
  const original = btn.innerHTML;

  btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg> Sending...';
  btn.style.opacity = '.7';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '✓ Sent!';
    btn.style.opacity = '1';
    formSuccess.classList.add('show');
    contactForm.reset();

    setTimeout(() => {
      btn.innerHTML = original;
      btn.disabled = false;
      formSuccess.classList.remove('show');
    }, 4000);
  }, 1500);
});


/* ══════════════════════════════════════
   12. HERO PARALLAX (subtle)
══════════════════════════════════════ */
const heroBg   = document.querySelector('.hero-bg');
const heroOrbs = document.querySelectorAll('.hero-orb');

window.addEventListener('scroll', () => {
  if (window.scrollY < window.innerHeight) {
    const y = window.scrollY * 0.25;
    heroBg.style.transform = `translateY(${y}px)`;
  }
}, { passive: true });

document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth  - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  heroOrbs.forEach((orb, i) => {
    const factor = (i + 1) * 0.5;
    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});


/* ══════════════════════════════════════
   13. STAGGER PROJECT CARDS
══════════════════════════════════════ */
document.querySelectorAll('.project-card').forEach((card, i) => {
  card.style.setProperty('--d', (i * 0.08) + 's');
});


/* ══════════════════════════════════════
   14. PROJECT CARD TILT EFFECT
══════════════════════════════════════ */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const xPct  = (e.clientX - rect.left) / rect.width  - 0.5;
    const yPct  = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateX(${-yPct * 6}deg) rotateY(${xPct * 6}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


/* ══════════════════════════════════════
   15. KEYBOARD ACCESSIBILITY
══════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  }
});


/* ══════════════════════════════════════
   16. ACTIVE NAV ON LOAD
══════════════════════════════════════ */
window.dispatchEvent(new Event('scroll'));

console.log(
  '%cSRIMANIHANDAN M · Portfolio%c\n✨ Built with passion | Tamil Nadu, India',
  'color:#7c6ff7;font-size:18px;font-weight:bold;',
  'color:#94a3b8;font-size:12px;'
);
