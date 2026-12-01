// Shared by index.html and pocket-arcade.html.
// Any link with data-nav gets a click ripple + page wipe, then goes to its page.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wipe = document.querySelector('.page-wipe');

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-nav]');
    if (!a || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (a.classList.contains('leaving')) return;
    a.classList.add('leaving');

    var r = a.getBoundingClientRect();
    var d = Math.max(r.width, r.height) * 2;
    var x = e.detail ? e.clientX - r.left : r.width / 2;   // keyboard click: use the centre
    var y = e.detail ? e.clientY - r.top : r.height / 2;
    var rp = document.createElement('span');
    rp.className = 'ripple';
    rp.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (x - d / 2) + 'px;top:' + (y - d / 2) + 'px';
    a.appendChild(rp);

    setTimeout(function () {
      if (wipe) { wipe.classList.remove('enter'); wipe.classList.add('leave'); }
    }, reduce ? 0 : 160);
    setTimeout(function () { location.href = a.href; }, reduce ? 0 : 620);
  });

  // Coming back with the browser's Back button: reset the buttons and the wipe
  window.addEventListener('pageshow', function (ev) {
    if (!ev.persisted) return;
    if (wipe) wipe.classList.remove('leave', 'enter');
    document.querySelectorAll('a[data-nav].leaving').forEach(function (a) { a.classList.remove('leaving'); });
    document.querySelectorAll('.ripple').forEach(function (n) { n.remove(); });
  });
})();
