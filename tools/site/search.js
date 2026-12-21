// Site search over search-index.json of the current release and language: every input.q with data-results="<list id>"
// (the sidebar and the home page). Matches are highlighted in the result title and in a short snippet of the section.
(function () {
  var inputs = document.querySelectorAll('input.q'), data = null;
  var brand = document.querySelector('a.brand');
  if (!inputs.length || !brand) return;
  var up = brand.getAttribute('href').replace(/index\.html$/, '');
  function load() { return data ? Promise.resolve(data) : fetch(up + 'search-index.json').then(function (r) { return r.json(); }).then(function (d) { return (data = d); }); }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mark(s, words) {
    var out = esc(s);
    words.forEach(function (w) { out = out.replace(new RegExp('(' + esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); });
    return out;
  }
  function snippet(text, words) {
    var low = text.toLowerCase(), at = -1;
    for (var i = 0; i < words.length && at < 0; i++) at = low.indexOf(words[i]);
    if (at < 0) return text.slice(0, 110);
    var from = Math.max(0, at - 40);
    return (from ? '…' : '') + text.slice(from, from + 120) + (from + 120 < text.length ? '…' : '');
  }
  Array.prototype.forEach.call(inputs, function (q) {
    var res = document.getElementById(q.dataset.results);
    q.addEventListener('input', function () {
      var words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      if (!words.length) { res.hidden = true; return; }
      load().then(function (d) {
        var hits = d.map(function (e) {
          var head = (e.title + ' ' + e.section).toLowerCase(), hay = head + ' ' + e.text.toLowerCase(), score = 0;
          for (var i = 0; i < words.length; i++) { if (hay.indexOf(words[i]) < 0) return null; score += head.indexOf(words[i]) >= 0 ? 2 : 1; }
          return { e: e, s: score };
        }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 12);
        res.innerHTML = hits.length ? hits.map(function (h) {
          var e = h.e;
          return '<li><a href="' + up + e.page + '.html' + (e.anchor ? '#' + e.anchor : '') + '"><b>' + mark(e.section || e.title, words) + '</b>' +
            (e.section ? '<small>' + esc(e.title) + '</small>' : '') + (e.text ? '<span>' + mark(snippet(e.text, words), words) + '</span>' : '') + '</a></li>';
        }).join('') : '<li class="none">' + esc(q.dataset.none || '') + '</li>';
        res.hidden = false;
      });
    });
    q.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { q.value = ''; res.hidden = true; }
      if (ev.key === 'Enter') { var a = res.querySelector('a'); if (a) location.href = a.href; }
    });
  });
})();
