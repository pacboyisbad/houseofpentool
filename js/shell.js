/* On every page: the phone menu, and the floating "Start a project" button. No libraries. */
/* Chrome fetches a page of ours when someone rests the pointer on its link or starts a tap, so it opens faster. Other browsers skip this. */
(function () {
  if (!(window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules') && !(navigator.connection && navigator.connection.saveData))) return;
  if (document.querySelector('meta[http-equiv][content*="sha256-"]')) return; /* locked pages (client, contact) allow no added scripts */
  var hint = document.createElement('script'); hint.type = 'speculationrules';
  hint.textContent = JSON.stringify({ prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/client*' } }] }, eagerness: 'moderate' }] });
  document.head.appendChild(hint);
})();
/* Remembers, for this visit only, the page someone landed on and the last page they read, so a booking or a form can say which page brought it. */
(function () {
  try { var p = location.pathname.replace(/\.html$/, ''); if (/^\/(booking|contact|client)/.test(p)) return; if (!sessionStorage.getItem('hop-first')) sessionStorage.setItem('hop-first', p); sessionStorage.setItem('hop-last', p); } catch (e) {}
})();
/* Phones: a slim bar with one question and "Book a free call". Shows after the first screen; steps aside while someone types, while the menu is open,
   and whenever a booking button or the footer is on screen. Calculators and games keep the bottom of the screen for themselves. */
(function () {
  var q = document.body.dataset.ask, top = document.querySelector('.topbar'), go = top && top.querySelector('.tb-go');
  if (!q || !go || document.getElementById('mbar') || document.getElementById('game') || !window.IntersectionObserver) return;
  var d = document.createElement('div'), t = document.createElement('b'), a = document.createElement('a'), near = new Set(), typing = false;
  d.className = 'askbar'; t.textContent = q; a.href = go.href; a.textContent = 'Book a free call'; d.append(t, a); document.body.appendChild(d);
  var set = function () { var on = scrollY > innerHeight * .8 && !near.size && !typing && !top.classList.contains('open'); d.classList.toggle('on', on); };
  var io = new IntersectionObserver(function (l) { l.forEach(function (e) { e.isIntersecting ? near.add(e.target) : near.delete(e.target); }); set(); });
  document.querySelectorAll('a[href*="booking#book"],.foot').forEach(function (e) { if (e !== a && !e.closest('.topbar,.foot .cols,.start')) io.observe(e); });
  addEventListener('scroll', set, { passive: true });
  document.addEventListener('focusin', function (e) { typing = !!e.target.closest('input,select,textarea'); set(); }); document.addEventListener('focusout', function () { typing = false; set(); });
  new MutationObserver(set).observe(top, { attributes: true, attributeFilter: ['class'] });
})();
(function () {
  var bar = document.querySelector('.topbar'), btn = bar && bar.querySelector('.tb-menu');
  if (!bar) return;
  if (btn) {
    var set = function (open) { bar.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu'; };
    btn.addEventListener('click', function () { set(!bar.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bar.classList.contains('open')) { set(false); btn.focus(); } });
    document.addEventListener('click', function (e) { if (!bar.contains(e.target) || e.target.closest('nav a')) set(false); });
    bar.addEventListener('focusout', function (e) { if (e.relatedTarget && !bar.contains(e.relatedTarget)) set(false); });
    matchMedia('(min-width:768px)').addEventListener('change', function () { set(false); });
  }
  /* The floating button shows after half a screen, once scrolling pauses, and only if the space
     under it is empty: never over text, pictures, links, forms, results or the footer.
     Pages that are already the booking step opt out with <body data-no-start>. */
  var go = bar.querySelector('.tb-go'), wide = matchMedia('(min-width:768px)');
  if (!go || document.body.hasAttribute('data-no-start')) return;
  var a = document.createElement('a'); a.className = 'start'; a.href = go.href; a.textContent = 'Start a project'; document.body.appendChild(a);
  var solid = 'a,button,input,select,textarea,label,p,h1,h2,h3,h4,h5,h6,li,dl,dt,dd,img,svg,canvas,video,iframe,table,figure,summary,details,form,blockquote,footer,[class*=card],[class*=out],[role=dialog]';
  var free = function () {
    if (scrollY < innerHeight * .5) return false;
    var r = a.getBoundingClientRect(), pad = 12;
    for (var i = 0; i < 5; i++) for (var j = 0; j < 3; j++) {
      var x = r.left - pad + (r.width + 2 * pad) * i / 4, y = r.top - pad + (r.height + 2 * pad) * j / 2;
      var hit = document.elementsFromPoint(Math.min(x, innerWidth - 2), Math.min(y, innerHeight - 2)).filter(function (e) { return e !== a; })[0];
      if (!hit || hit.closest(solid)) return false;
    }
    return true;
  };
  var timer, check = function () { a.classList.toggle('on', wide.matches && free()); };
  var move = function () { if (a.classList.contains('on') && !free()) a.classList.remove('on'); clearTimeout(timer); timer = setTimeout(check, 200); };
  addEventListener('scroll', move, { passive: true }); addEventListener('resize', move); addEventListener('load', move);
  if (window.ResizeObserver) new ResizeObserver(move).observe(document.body); /* pictures loading can push text under the button */
})();
