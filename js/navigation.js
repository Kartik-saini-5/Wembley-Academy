/* ==========================================================================
   WEMBLEY ACADEMY — navigation.js
   Responsibilities:
     · open/close the mobile navigation panel
     · backdrop, body scroll lock, Escape key, focus trap
     · reset the panel when the viewport becomes desktop
     · toggle the header's glass background on scroll
   Depends on: #site-header, #nav-toggle, #primary-nav, #nav-backdrop
   ========================================================================== */
(function() {
  'use strict';
  
  var header = document.getElementById('site-header');
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('primary-nav');
  var backdrop = document.getElementById('nav-backdrop');
  
  if (!header || !toggle || !nav || !backdrop) {
    return;
  }
  
  var DESKTOP = window.matchMedia('(min-width: 1024px)');
  var FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';
  var scrollQueued = false;
  
  function isOpen() {
    return nav.classList.contains('is-open');
  }
  
  function updateHeaderState() {
    var scrolled = window.scrollY > 24;
    header.classList.toggle('is-scrolled', scrolled || isOpen());
  }
  
  function setOpen(open, returnFocus) {
    nav.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-visible', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute(
      'aria-label',
      open ? 'Close navigation menu' : 'Open navigation menu'
    );
    document.body.classList.toggle('nav-open', open);
    
    if (open) {
      var first = nav.querySelector(FOCUSABLE);
      if (first) {
        first.focus();
      }
    } else if (returnFocus) {
      toggle.focus();
    }
    
    updateHeaderState();
  }
  
  /* ---- Toggle button ---- */
  toggle.addEventListener('click', function() {
    setOpen(!isOpen(), true);
  });
  
  /* ---- Backdrop ---- */
  backdrop.addEventListener('click', function() {
    setOpen(false, false);
  });
  
  /* ---- Closing after choosing a link ---- */
  nav.addEventListener('click', function(event) {
    var link = event.target.closest('a');
    if (link && isOpen()) {
      setOpen(false, false);
    }
  });
  
  /* ---- Keyboard: Escape + focus trap ---- */
  document.addEventListener('keydown', function(event) {
    if (!isOpen()) {
      return;
    }
    
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false, true);
      return;
    }
    
    if (event.key !== 'Tab') {
      return;
    }
    
    var items = Array.prototype.filter.call(
      nav.querySelectorAll(FOCUSABLE),
      function(el) {
        return el.offsetParent !== null || el === document.activeElement;
      }
    );
    
    if (items.length === 0) {
      return;
    }
    
    var first = items[0];
    var last = items[items.length - 1];
    
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  
  /* ---- Header state on scroll (requestAnimationFrame throttled) ---- */
  function onScroll() {
    if (scrollQueued) {
      return;
    }
    scrollQueued = true;
    window.requestAnimationFrame(function() {
      scrollQueued = false;
      updateHeaderState();
    });
  }
  
  window.addEventListener('scroll', onScroll, { passive: true });
  
  /* ---- Reset when switching to desktop ---- */
  function handleBreakpointChange(event) {
    if (event.matches && isOpen()) {
      setOpen(false, false);
    }
  }
  
  if (typeof DESKTOP.addEventListener === 'function') {
    DESKTOP.addEventListener('change', handleBreakpointChange);
  } else if (typeof DESKTOP.addListener === 'function') {
    DESKTOP.addListener(handleBreakpointChange);
  }
  
  /* ---- Initial state ---- */
  updateHeaderState();
  /* ---- Academics Dropdown Toggle ---- */
var dropdownItems = document.querySelectorAll('.nav__item--dropdown');

dropdownItems.forEach(function(item) {
  var toggleBtn = item.querySelector('.nav__dropdown-toggle');
  if (!toggleBtn) return;
  
  toggleBtn.addEventListener('click', function(event) {
    event.stopPropagation();
    var isOpen = item.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
});

// Bahar click karne par desktop dropdown band ho jaye
document.addEventListener('click', function(event) {
  dropdownItems.forEach(function(item) {
    if (!item.contains(event.target)) {
      item.classList.remove('is-open');
      var btn = item.querySelector('.nav__dropdown-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  });
});
})();