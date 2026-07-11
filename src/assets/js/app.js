(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var menuToggle = document.querySelector('[data-menu-toggle]');
    var nav = document.querySelector('.main-nav');
    if (menuToggle && nav) {
      menuToggle.addEventListener('click', function () { nav.classList.toggle('is-open'); });
    }
  });
})();
