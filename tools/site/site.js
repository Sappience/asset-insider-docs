// Site behaviour: the Menu button on small screens, "/" to search, screenshots open larger on click, the video length on its
// card, and the current section marked in "On this page".
(function () {
  var menu = document.querySelector('.menu'), nav = document.getElementById('nav');
  if (menu && nav) menu.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // section menus and the language list: a click opens one (and closes the others); Esc, a click outside or leaving with Tab closes it
  var menus = document.querySelectorAll('.secnav .sm > button, .lang > button');
  function shut(except) {
    menus.forEach(function (b) { if (b !== except) { b.setAttribute('aria-expanded', 'false'); document.getElementById(b.getAttribute('aria-controls')).hidden = true; } });
  }
  // the panel opens under its button, moved left only as far as it needs to stay on the screen
  function place(b, panel) {
    panel.style.left = '0';
    var over = panel.getBoundingClientRect().right - (document.documentElement.clientWidth - 12);
    if (over > 0) panel.style.left = -Math.min(over, b.getBoundingClientRect().left - 12) + 'px';
  }
  menus.forEach(function (b) {
    var panel = document.getElementById(b.getAttribute('aria-controls'));
    b.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var open = b.getAttribute('aria-expanded') !== 'true';
      shut(b);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
      if (open) place(b, panel);
    });
    panel.addEventListener('click', function (ev) { ev.stopPropagation(); });
    window.addEventListener('resize', function () { if (!panel.hidden) place(b, panel); });
    b.parentNode.addEventListener('focusout', function (ev) { if (!b.parentNode.contains(ev.relatedTarget)) { b.setAttribute('aria-expanded', 'false'); panel.hidden = true; } });
  });
  document.addEventListener('click', function () { shut(null); });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    var open = Array.prototype.find.call(menus, function (b) { return b.getAttribute('aria-expanded') === 'true'; });
    if (open) { shut(null); open.focus(); }
  });

  // "/" jumps to the search box (not while typing in a field)
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== '/' || /^(input|textarea|select)$/i.test(ev.target.tagName)) return;
    var q = Array.prototype.find.call(document.querySelectorAll('.top-search input.q, .hero-search input.q, aside input.q'), function (i) { return i.offsetParent; }) || document.querySelector('aside input.q');
    if (!q) return;
    ev.preventDefault();
    if (q.closest('aside') && !document.body.classList.contains('nav-open') && getComputedStyle(nav).display === 'none') menu.click();
    q.focus();
  });

  // screenshots: click to see them larger; Esc, a click or ✕ closes
  var zoom = document.querySelector('.zoom'), big = zoom && zoom.querySelector('img'), last = null;
  function close() { zoom.hidden = true; document.body.style.overflow = ''; if (last) last.focus(); }
  if (zoom) {
    document.querySelectorAll('main img').forEach(function (img) {
      if (img.closest('a')) return;
      img.tabIndex = 0;
      img.classList.add('zoomable');
      function open() { last = img; big.src = img.currentSrc || img.src; big.alt = img.alt; zoom.hidden = false; document.body.style.overflow = 'hidden'; zoom.querySelector('button').focus(); }
      img.addEventListener('click', open);
      img.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(); } });
    });
    zoom.addEventListener('click', close);
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !zoom.hidden) close(); });
  }

  // the video's length next to its caption
  document.querySelectorAll('figure.video video').forEach(function (v) {
    function show() {
      if (!isFinite(v.duration)) return;
      var s = Math.round(v.duration), d = v.closest('figure').querySelector('.dur');
      if (d) d.textContent = ' · ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    }
    if (v.readyState >= 1) show(); else v.addEventListener('loadedmetadata', show);
  });

  // "On this page": mark the section in view
  var links = document.querySelectorAll('.toc a');
  if (links.length && 'IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (a) { byId[decodeURIComponent(a.hash.slice(1))] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute('aria-current'); });
        var a = byId[e.target.id]; if (a) a.setAttribute('aria-current', 'location');
      });
    }, { rootMargin: '0px 0px -70% 0px' });
    Object.keys(byId).forEach(function (id) { var h = document.getElementById(id); if (h) io.observe(h); });
  }
})();
