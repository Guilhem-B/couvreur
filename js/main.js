(function () {
  'use strict';
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  var yearEl = document.getElementById('year');
  var reveals = document.querySelectorAll('.reveal');

  window.addEventListener('scroll', function () {
    nav.classList.toggle('nav--scrolled', window.scrollY > 50);
  }, { passive: true });

  function toggleMenu() {
    var isOpen = navLinks.classList.toggle('nav-links--open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }
  function closeMenu() {
    navLinks.classList.remove('nav-links--open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
  navToggle.addEventListener('click', toggleMenu);
  navLinks.querySelectorAll('a').forEach(function (l) { l.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
