// Site search over search-index.json of the current release and language: every input.q with data-results="<list id>"
// (the sidebar and the home page). Matches are highlighted in the result title and in a short snippet of the section.
(function () {
  var inputs = document.querySelectorAll('input.q'), data = null;
  var brand = document.querySelector('a.brand');
  if (!inputs.length || !brand) return;
  var up = brand.getAttribute('href').replace(/index\.html$/, '');
  function load() { return data ? Promise.resolve(data) : fetch(up + 'search-index.json').then(function (r) { return r.json(); }).then(function (d) {
    d.forEach(function (e) { e.head = fold(e.title + ' ' + e.section); e.hay = e.head + ' ' + fold(e.text); });
    return (data = d);
  }); }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // lower case without accents ("ordenes" finds "órdenes"), as the search in the app
  function fold(s) { return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, ''); }
  function mark(s, words) {
    var low = '', at = [], on = [], out = '', i, k;
    for (i = 0; i < s.length; i++) { var f = fold(s[i]); for (k = 0; k < f.length; k++) at.push(i); low += f; }
    words.forEach(function (w) { for (var p = low.indexOf(w); p >= 0; p = low.indexOf(w, p + w.length)) for (k = p; k < p + w.length; k++) on[at[k]] = true; });
    for (i = 0; i < s.length; i++) out += (on[i] && !on[i - 1] ? '<mark>' : '') + esc(s[i]) + (on[i] && !on[i + 1] ? '</mark>' : '');
    return out;
  }
  function snippet(text, words) {
    var low = fold(text), at = -1;
    for (var i = 0; i < words.length && at < 0; i++) at = low.indexOf(words[i]);
    if (at < 0) return text.slice(0, 110);
    var from = Math.max(0, at - 40);
    return (from ? '…' : '') + text.slice(from, from + 120) + (from + 120 < text.length ? '…' : '');
  }
  Array.prototype.forEach.call(inputs, function (q) {
    var res = document.getElementById(q.dataset.results);
    q.addEventListener('input', function () {
      var words = fold(q.value).split(/\s+/).filter(Boolean);
      if (!words.length) { res.hidden = true; return; }
      load().then(function (d) {
        var hits = d.map(function (e) {
          var head = e.head, hay = e.hay, score = 0;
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
