// nac site: two small helpers, no tracking, nothing loaded from elsewhere
(function () {
  // people who ask for less motion get a still picture; they can still press play
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('video.loop').forEach(function (v) {
    if (calm) { v.removeAttribute('autoplay'); v.pause(); v.setAttribute('controls', ''); }
  });
  // the watch page: switch between the two versions of the same film
  var film = document.getElementById('film');
  if (!film) return;
  document.querySelectorAll('button[data-src]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.getAttribute('aria-pressed') === 'true') return;
      document.querySelectorAll('button[data-src]').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      film.pause(); film.poster = b.dataset.poster; film.src = b.dataset.src; film.load();
      var w = document.getElementById('voice'); if (w) w.textContent = b.dataset.voice;
    });
  });
})();
