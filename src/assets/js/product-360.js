(function () {
  'use strict';
  function initViewer(root) {
    var raw = root.getAttribute('data-frames') || '';
    var frames = raw.split('|').filter(Boolean);
    if (frames.length < 2) return;
    var img = root.querySelector('.product-360__frame');
    var hint = root.querySelector('.product-360__hint');
    var total = frames.length;
    var current = 0;
    var dragging = false;
    var startX = 0;
    var startFrame = 0;
    var sensitivity = Math.max(4, Math.round(280 / total));
    frames.forEach(function (src) { var pre = new Image(); pre.src = src; });
    function setFrame(index) {
      current = ((index % total) + total) % total;
      img.src = frames[current];
    }
    function onPointerDown(e) {
      dragging = true;
      startX = (e.touches ? e.touches[0].clientX : e.clientX);
      startFrame = current;
      root.classList.add('is-dragging');
      if (hint) hint.style.opacity = '0';
      e.preventDefault();
    }
    function onPointerMove(e) {
      if (!dragging) return;
      var x = (e.touches ? e.touches[0].clientX : e.clientX);
      var delta = x - startX;
      var steps = Math.round(delta / sensitivity);
      setFrame(startFrame - steps);
    }
    function onPointerUp() {
      dragging = false;
      root.classList.remove('is-dragging');
    }
    root.addEventListener('mousedown', onPointerDown);
    root.addEventListener('touchstart', onPointerDown, { passive: false });
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('touchmove', onPointerMove, { passive: false });
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('touchend', onPointerUp);
    root.addEventListener('wheel', function (e) {
      e.preventDefault();
      setFrame(current + (e.deltaY > 0 ? 1 : -1));
    }, { passive: false });
    setFrame(0);
  }
  function boot() {
    document.querySelectorAll('[data-product-360]').forEach(initViewer);
    document.querySelectorAll('.gallery-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-tab');
        document.querySelectorAll('.gallery-tab').forEach(function (t) { t.classList.toggle('is-active', t === tab); });
        document.querySelectorAll('.gallery-pane').forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-pane') === target); });
      });
    });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
})();
