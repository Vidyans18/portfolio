/* ===========================
   script.js – Portfolio JS
=========================== */

// ---- NAVBAR SCROLL + ACTIVE LINK ----
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled style
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  // Active nav link based on scroll position
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 90;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksContainer.classList.toggle('open');
});

// Close menu on link click
navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksContainer.classList.remove('open');
  });
});

// ---- SCROLL REVEAL ----
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger sibling reveals
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((el, idx) => {
        if (el === entry.target) delay = idx * 80;
      });
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ---- PROJECT TOGGLE ----
function toggleDetails(detailsId, toggleId) {
  const details = document.getElementById(detailsId);
  const btn = document.getElementById(toggleId);
  const isOpen = details.classList.toggle('open');
  btn.textContent = isOpen ? 'Show Less ↑' : 'Read More ↓';
}

// ---- CONTACT FORM ----
const contactForm = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success-msg');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('form-name').value.trim();
  const email = document.getElementById('form-email').value.trim();
  const message = document.getElementById('form-message').value.trim();

  if (!name || !email || !message) {
    shakeForm();
    return;
  }

  const submitBtn = document.getElementById('form-submit-btn');
  submitBtn.textContent = 'Sending…';
  submitBtn.disabled = true;

  // Simulate send (no backend)
  setTimeout(() => {
    contactForm.reset();
    submitBtn.textContent = 'Send Message 🚀';
    submitBtn.disabled = false;
    successMsg.classList.add('show');
    setTimeout(() => successMsg.classList.remove('show'), 4000);
  }, 1200);
});

function shakeForm() {
  contactForm.style.animation = 'shake 0.4s ease';
  contactForm.addEventListener('animationend', () => {
    contactForm.style.animation = '';
  }, { once: true });
}

// Inject shake keyframes
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-6px); }
    40% { transform: translateX(6px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(4px); }
  }
`;
document.head.appendChild(styleSheet);

// ---- SMOOTH SCROLL (fallback for older browsers) ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ---- TYPING EFFECT on Hero Tagline ----
const tagline = document.querySelector('.hero-tagline');
if (tagline) {
  const phrases = [
    'Solving real world problems with <span class="accent-text">innovative tech</span>',
    'Building <span class="accent-text">web & embedded</span> solutions',
    'Passionate about <span class="accent-text">robotics & code</span>',
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let plain = [];

  function getPlain(html) {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent;
  }

  plain = phrases.map(p => getPlain(p));

  function type() {
    const fullText = plain[phraseIndex];
    const fullHTML = phrases[phraseIndex];

    if (!isDeleting) {
      charIndex++;
      tagline.innerHTML = fullHTML.substring(0, charIndex) + (charIndex < fullHTML.length ? '<span class="cursor-blink">|</span>' : '');
      if (charIndex >= fullText.length) {
        isDeleting = true;
        setTimeout(type, 2200);
        return;
      }
    } else {
      charIndex--;
      tagline.innerHTML = fullText.substring(0, charIndex) + '<span class="cursor-blink">|</span>';
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    setTimeout(type, isDeleting ? 40 : 60);
  }

  // Add cursor blink style
  const cursorStyle = document.createElement('style');
  cursorStyle.textContent = `
    .cursor-blink {
      display: inline-block;
      color: var(--accent);
      animation: blink 0.8s step-end infinite;
      font-weight: 300;
    }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  `;
  document.head.appendChild(cursorStyle);

  // Delay start so hero reveals first
  setTimeout(() => {
    tagline.innerHTML = '';
    type();
  }, 1200);
}

// ---- SKILL TAG HOVER PULSE ----
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', () => {
    tag.style.transform = 'scale(1.08)';
  });
  tag.addEventListener('mouseleave', () => {
    tag.style.transform = 'scale(1)';
  });
});

// ---- NAVBAR ACTIVE ON LOAD ----
window.dispatchEvent(new Event('scroll'));
