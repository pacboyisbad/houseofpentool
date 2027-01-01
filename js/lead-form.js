/* The project form on /contact. Sends to a script in our own Google account, which emails us and adds a row to our sheet. */
(function () {
  'use strict';
  var URL = 'https://script.google.com/macros/s/AKfycbwhDDzHwTkWsdKVItuRCLzLlcY0NDf2Jy5G-Ey5Q09OeagF6MYV5LKG-OtGRCbf-uhm/exec'; /* web address of that script, ends in /exec */
  var f = document.getElementById('lead'); if (!f) return;
  var $ = function (s) { return f.querySelector(s); }, t0 = Date.now(), photo = null, say = $('.lf-say'), go = $('.lf-go'), drop = $('.lf-photo'), pick = $('#lf-file');
  var q = new URLSearchParams(location.search).get('pack'); if (q) f.querySelectorAll('[name=pack]').forEach(function (c) { if (c.value.toLowerCase() === q.toLowerCase()) c.checked = true; });

  /* make the photo small in the browser; this also drops location and camera data */
  function shrink(file) {
    return new Promise(function (ok, no) {
      var r = new FileReader(); r.onerror = no; r.onload = function () {
        var i = new Image(); i.onerror = no; i.onload = function () {
          var k = Math.min(1, 1600 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k);
          var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', 0.82));
        }; i.src = r.result;
      }; r.readAsDataURL(file);
    });
  }
  function take(file) {
    if (!file) return; msg('');
    shrink(file).then(function (d) { photo = d; var im = $('.lf-photo img'); im.src = d; im.hidden = false; drop.classList.add('has'); $('.lf-photo b').textContent = 'Photo added'; $('.lf-rm').hidden = false; }, function () { msg('That photo didn’t open. Try a JPG or PNG, or send the form without it.', 1); });
  }
  pick.onchange = function () { take(pick.files[0]); };
  ['dragover', 'dragleave', 'drop'].forEach(function (n) { drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.toggle('over', n === 'dragover'); if (n === 'drop') take(e.dataTransfer.files[0]); }); });
  $('.lf-rm').onclick = function () { photo = null; pick.value = ''; $('.lf-photo img').hidden = true; drop.classList.remove('has'); $('.lf-photo b').textContent = 'Add a photo of the pack'; this.hidden = true; };

  function msg(t, bad) { say.textContent = t; say.classList.toggle('bad', !!bad); }
  /* which page brought them here: where they landed, then the page before this one */
  function from() { try { var a = sessionStorage.getItem('hop-first') || '', b = sessionStorage.getItem('hop-last') || ''; return a === b ? a : a + ' then ' + b; } catch (e) { return ''; } }
  function val(n) { return (f.elements[n].value || '').trim(); }
  function bad(el, t) { msg(t, 1); el.setAttribute('aria-invalid', 'true'); el.focus(); }
  f.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); });
  function sent() { f.hidden = true; var d = document.getElementById('lead-done'); d.hidden = false; d.focus({ preventScroll: true }); requestAnimationFrame(function () { scrollTo({ top: d.getBoundingClientRect().top + scrollY - 130, behavior: 'instant' }); }); }
  function failed() { go.disabled = false; go.textContent = 'Send it'; msg('It didn’t go through, and nothing you typed is lost. Press Send again, or write to udbhav@mrpentool.com.', 1); }
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (go.disabled) return;
    if (!val('product')) return bad(f.elements.product, 'Tell us what the product is. A few words will do.');
    if (!val('name')) return bad(f.elements.name, 'What should we call you?');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email'))) return bad(f.elements.email, 'Check your email. That’s where we’ll reply.');
    var d = { packs: [].map.call(f.querySelectorAll('[name=pack]:checked'), function (c) { return c.value; }).join(', '), product: val('product'), market: val('market'), when: val('when'), budget: val('budget'), name: val('name'), email: val('email'), phone: val('phone'), site: val('company_site'), secs: Math.round((Date.now() - t0) / 1000), photo: photo || '', page: from() };
    go.disabled = true; go.textContent = 'Sending…'; msg('');
    if (!URL) return failed();
    var ctl = new AbortController(), tm = setTimeout(function () { ctl.abort(); }, 45000);
    fetch(URL, { method: 'POST', body: JSON.stringify(d), signal: ctl.signal }).then(function (r) { return r.json(); }).then(function (r) { clearTimeout(tm); r && r.ok ? sent() : failed(); }, function () { clearTimeout(tm); failed(); });
  });
})();
