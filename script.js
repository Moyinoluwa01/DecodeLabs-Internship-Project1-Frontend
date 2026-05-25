/* ── Hamburger Menu ─────────────────────────────────── */
var burger    = document.getElementById('burgerBtn');
var mobileNav = document.getElementById('mobileNav');

burger.addEventListener('click', function() {
  var isOpen = mobileNav.classList.contains('open');
  if (isOpen) {
    mobileNav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  } else {
    mobileNav.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
});

var drawerLinks = document.querySelectorAll('.drawer-link');
for (var i = 0; i < drawerLinks.length; i++) {
  drawerLinks[i].addEventListener('click', function() {
    mobileNav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
}

/* ── Scroll-to-top button ───────────────────────────── */
var scrollBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', function() {
  if (window.scrollY > 400) {
    scrollBtn.classList.add('show');
  } else {
    scrollBtn.classList.remove('show');
  }
});

scrollBtn.addEventListener('click', function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Reveal on scroll (Intersection Observer) ────────── */
var revealEls = document.querySelectorAll('.reveal');

var revealObserver = new IntersectionObserver(function(entries) {
  for (var i = 0; i < entries.length; i++) {
    if (entries[i].isIntersecting) {
      entries[i].target.classList.add('visible');
      revealObserver.unobserve(entries[i].target);
    }
  }
}, { threshold: 0.15 });

for (var i = 0; i < revealEls.length; i++) {
  revealObserver.observe(revealEls[i]);
}

/* ── Skill bars animate on scroll ───────────────────── */
var skillFills = document.querySelectorAll('.skill-item__fill');

var skillObserver = new IntersectionObserver(function(entries) {
  for (var i = 0; i < entries.length; i++) {
    if (entries[i].isIntersecting) {
      var fill = entries[i].target;
      fill.style.width = fill.getAttribute('data-width') + '%';
      skillObserver.unobserve(fill);
    }
  }
}, { threshold: 0.3 });

for (var i = 0; i < skillFills.length; i++) {
  skillObserver.observe(skillFills[i]);
}

/* ── Toast notification ──────────────────────────────── */
function showToast(msg, duration) {
  if (!duration) { duration = 2800; }
  var toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(function() {
    toast.classList.remove('show');
  }, duration);
}

/* ── CTA Button ──────────────────────────────────────── */
document.getElementById('ctaBtn').addEventListener('click', function() {
  showToast('Open your IDE and initialize the repository!');
});

/* ── Active nav link highlight on scroll ─────────────── */
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav__links a');

window.addEventListener('scroll', function() {
  var current = '';
  for (var i = 0; i < sections.length; i++) {
    if (window.scrollY >= sections[i].offsetTop - 100) {
      current = sections[i].id;
    }
  }
  for (var j = 0; j < navLinks.length; j++) {
    if (navLinks[j].getAttribute('href') === '#' + current) {
      navLinks[j].style.color = 'var(--mocha-dk)';
    } else {
      navLinks[j].style.color = '';
    }
  }
});
