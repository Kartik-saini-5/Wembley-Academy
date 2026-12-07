/* ==========================================================================
   WEMBLEY ACADEMY — animations.js
   Responsibilities:
     · Accordion open/close logic with dynamic height
     · Accessible aria-expanded toggling
   ========================================================================== */
(function() {
  'use strict';
  
  // 1. Accordion Logic
  var accordions = document.querySelectorAll('.accordion__trigger');
  
  if (accordions.length > 0) {
    accordions.forEach(function(trigger) {
      trigger.addEventListener('click', function() {
        var isExpanded = this.getAttribute('aria-expanded') === 'true';
        var content = this.nextElementSibling;
        
        // Optional: Close other accordions (Exclusive accordion)
        // document.querySelectorAll('.accordion__trigger').forEach(function(otherTrigger) {
        //   if (otherTrigger !== trigger) {
        //     otherTrigger.setAttribute('aria-expanded', 'false');
        //     otherTrigger.nextElementSibling.style.maxHeight = null;
        //   }
        // });
        
        if (isExpanded) {
          // Close it
          this.setAttribute('aria-expanded', 'false');
          content.style.maxHeight = null;
        } else {
          // Open it
          this.setAttribute('aria-expanded', 'true');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  }
})();