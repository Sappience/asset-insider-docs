// Site search over search-index.json of the current release and language.
(function () {
  var q = document.getElementById('q'), res = document.getElementById('results'), data = null;
  if (!q) return;
  function load() { return data ? Promise.resolve(data) : fetch(q.dataset.index).then(function (r) { return r.json(); }).then(function (d) { return (data = d); }); }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  q.addEventListener('input', function () {
    var words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) { res.hidden = true; return; }
    load().then(function (d) {
      var hits = d.map(function (e) {
        var hay = (e.title + ' ' + e.section + ' ' + e.text).toLowerCase(), score = 0;
        for (var i = 0; i < words.length; i++) { if (hay.indexOf(words[i]) < 0) return null; if ((e.title + ' ' + e.section).toLowerCase().indexOf(words[i]) >= 0) score += 2; else score += 1; }
        return { e: e, s: score };
      }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 12);
      res.innerHTML = hits.length ? hits.map(function (h) {
        var e = h.e;
        return '<li><a href="' + q.dataset.up + e.page + '.html' + (e.anchor ? '#' + e.anchor : '') + '">' + esc(e.section || e.title) + (e.section ? '<small>' + esc(e.title) + '</small>' : '') + '</a></li>';
      }).join('') : '<li>' + esc(q.dataset.none) + '</li>';
      res.hidden = false;
    });
  });
})();
