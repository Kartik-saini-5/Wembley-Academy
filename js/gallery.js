/* ==========================================================================
   WEMBLEY ACADEMY — gallery.js
   Handles filtering for the Campus Life gallery
   ========================================================================== */
(function() {
  'use strict';
  
  var filterBtns = document.querySelectorAll('.gallery-filter-btn');
  var galleryItems = document.querySelectorAll('.gallery-item');
  
  if (filterBtns.length === 0 || galleryItems.length === 0) return;
  
  filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      // Remove active class from all buttons
      filterBtns.forEach(function(b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      
      // Add active class to clicked button
      this.classList.add('is-active');
      this.setAttribute('aria-selected', 'true');
      
      var filterValue = this.getAttribute('data-filter');
      
      galleryItems.forEach(function(item) {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          // Trigger reflow for animation
          void item.offsetWidth;
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(function() {
            item.style.display = 'none';
          }, 300); // Matches CSS transition
        }
      });
    });
  });
})();