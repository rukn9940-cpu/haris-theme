(function () {
  'use strict';
  function initReels(root) {
    var items = Array.prototype.slice.call(root.querySelectorAll('.product-reels__item'));
    if (!items.length) return;
    items.forEach(function (item) {
      var video = item.querySelector('video');
      var toggle = item.querySelector('.product-reels__toggle');
      if (!video || !toggle) return;
      function play() { video.play().catch(function () {}); item.classList.add('is-playing'); }
      function pause() { video.pause(); item.classList.remove('is-playing'); }
      toggle.addEventListener('click', function () { if (video.paused) play(); else pause(); });
      video.addEventListener('click', function () { if (video.paused) play(); else pause(); });
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target.querySelector('video');
        if (!video) return;
        if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
          video.play().catch(function () {});
          entry.target.classList.add('is-playing');
        } else {
          video.pause();
          entry.target.classList.remove('is-playing');
        }
      });
    }, { threshold: [0, 0.6, 1] });
    items.forEach(function (item) { observer.observe(item); });
  }
  function boot() { document.querySelectorAll('[data-product-reels]').forEach(initReels); }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
})();
