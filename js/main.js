/* ==========================================================================
   WEMBLEY ACADEMY — main.js
   Responsibilities:
     · reveal elements as they enter the viewport (IntersectionObserver)
     · highlight the nav link for the section currently in view
     · keep the footer copyright year current
   Depends on: .reveal, .nav__link[href^="#"], #copyright-year
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var supportsObserver = 'IntersectionObserver' in window;

  /* ------------------------------------------------------------------
     1. Copyright year
     ------------------------------------------------------------------ */
  var yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------
     2. Scroll reveal
     ------------------------------------------------------------------ */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function revealAll() {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  if (revealItems.length > 0) {
    if (!supportsObserver || reduceMotion) {
      revealAll();
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
      );

      revealItems.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }

  /* ------------------------------------------------------------------
     3. Scrollspy — marks the nav link of the section in view
     ------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav__link[href^="#"]')
  );

  if (supportsObserver && navLinks.length > 0) {
    var sectionMap = {};
    var sections = [];

    navLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      if (!id) {
        return;
      }
      var section = document.getElementById(id);
      if (!section) {
        return;
      }
      if (!sectionMap[id]) {
        sectionMap[id] = [];
        sections.push(section);
      }
      sectionMap[id].push(link);
    });

    if (sections.length > 0) {
      var spyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) {
              return;
            }
            navLinks.forEach(function (link) {
              link.classList.remove('is-active');
              link.removeAttribute('aria-current');
            });
            (sectionMap[entry.target.id] || []).forEach(function (link) {
              link.classList.add('is-active');
              link.setAttribute('aria-current', 'true');
            });
          });
        },
        { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
      );

      sections.forEach(function (section) {
        spyObserver.observe(section);
      });
    }
  }
  /* ------------------------------------------------------------------
   4. Portal Theme Switcher
   ------------------------------------------------------------------ */
var themeBtns = document.querySelectorAll('.theme-btn');
var portalBody = document.body;

// Function to apply theme
function setTheme(themeName) {
  // Remove all theme classes
  portalBody.classList.remove('theme-gold', 'theme-maroon');
  
  // Add selected theme class (blue is default, so we don't need a class for it)
  if (themeName !== 'blue') {
    portalBody.classList.add('theme-' + themeName);
  }
  
  // Update active button state
  themeBtns.forEach(function(btn) {
    btn.classList.remove('is-active');
    if (btn.getAttribute('data-theme') === themeName) {
      btn.classList.add('is-active');
    }
  });
  
  // Save to localStorage
  localStorage.setItem('wa_portal_theme', themeName);
}

// Apply saved theme on load
if (themeBtns.length > 0) {
  var savedTheme = localStorage.getItem('wa_portal_theme') || 'blue';
  setTheme(savedTheme);
  
  // Add click listeners
  themeBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      setTheme(this.getAttribute('data-theme'));
    });
  });
}
/* ------------------------------------------------------------------
   5. Random Theme Shuffler (Royal vs Sage)
   ------------------------------------------------------------------ */
var themeShufflerBtn = document.getElementById('theme-shuffler');

function applyRandomTheme() {
  // 0 matlab Royal (Default), 1 matlab Sage
  var randomTheme = Math.random() < 0.5 ? 'default' : 'sage';
  
  if (randomTheme === 'sage') {
    document.body.classList.add('theme-sage');
  } else {
    document.body.classList.remove('theme-sage');
  }
}

// Apply random theme on every page load
applyRandomTheme();

// Toggle theme manually on button click
if (themeShufflerBtn) {
  themeShufflerBtn.addEventListener('click', function() {
    if (document.body.classList.contains('theme-sage')) {
      document.body.classList.remove('theme-sage');
    } else {
      document.body.classList.add('theme-sage');
    }
  });
}
})();