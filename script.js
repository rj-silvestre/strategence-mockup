/* ═══════════════════════════════════════════
   STRATEGENCE — Interactive JS
═══════════════════════════════════════════ */

// ─── Nav scroll behavior ───
const nav = document.getElementById('nav');
let lastY = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 20) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  lastY = y;
}, { passive: true });

// ─── Reveal on scroll ───
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings in the same parent
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sibling, idx) => {
        if (sibling === entry.target) {
          delay = idx * 80;
        }
      });
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => observer.observe(el));

// ─── Animated counter for signal cards ───
function animateValue(el, start, end, duration) {
  const range = end - start;
  const startTime = performance.now();
  const isDecimal = String(end).includes('.');

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = start + range * eased;

    el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}

// Observe signal cards
const signalValues = document.querySelectorAll('.signal-value');
const signalObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const span = el.querySelector('span');
      const text = el.textContent.replace(span ? span.textContent : '', '').trim();
      const num = parseFloat(text.replace(/,/g, ''));

      if (!isNaN(num)) {
        const numNode = document.createTextNode('0');
        el.insertBefore(numNode, el.firstChild);
        // remove old text node
        el.childNodes.forEach(node => {
          if (node.nodeType === 3 && node.textContent.trim() && node !== numNode) {
            el.removeChild(node);
          }
        });

        setTimeout(() => {
          animateValue({ 
            textContent: '0',
            set textContent(v) { numNode.textContent = v; }
          }, 0, num, 1200);
        }, 300);
      }

      signalObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

signalValues.forEach(el => signalObserver.observe(el));

// ─── Mobile nav (simple toggle) ───
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    const isOpen = navLinks.style.display === 'flex';
    navLinks.style.display = isOpen ? '' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '64px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(8, 10, 18, 0.98)';
    navLinks.style.padding = '1rem 2rem 2rem';
    navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
    navLinks.style.backdropFilter = 'blur(16px)';
    navLinks.style.zIndex = '99';
    if (isOpen) {
      navLinks.style.display = 'none';
    }
  });
}

// ─── Smooth scroll for nav links ───
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // close mobile nav if open
      if (navLinks && window.innerWidth < 768) {
        navLinks.style.display = 'none';
      }
    }
  });
});

// ─── Glowing card border on mouse move ───
document.querySelectorAll('.signal-card, .problem-card, .service-card, .system-node, .insight-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  });
});

// ─── CTA form prevent default ───
const ctaForm = document.querySelector('.cta-form');
if (ctaForm) {
  ctaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = ctaForm.querySelector('.cta-input');
    const btn = ctaForm.querySelector('.btn');
    if (input.value.includes('@')) {
      btn.textContent = '✓ Check Your Inbox';
      btn.style.background = 'linear-gradient(135deg, #00C8D4 0%, #6B7FFF 100%)';
      input.value = '';
    }
  });

  ctaForm.querySelector('.btn').addEventListener('click', (e) => {
    const input = ctaForm.querySelector('.cta-input');
    if (input.value.includes('@')) {
      e.target.textContent = '✓ Check Your Inbox';
      input.value = '';
    }
  });
}
