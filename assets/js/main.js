/* ==========================================================================
   TO PRETTY TO DIE — page behaviour
   Motion is a design decision here, so everything below is gated on
   prefers-reduced-motion and degrades to a fully static, readable page.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- hero curtain ------------------------------------------------------ */
  function ready() { root.classList.add('is-ready'); }
  if (document.fonts && document.fonts.ready) {
    // hold the curtain until Bodoni is actually rendering, so the wordmark
    // never reveals in the fallback face and then reflows
    var fired = false;
    var go = function () { if (!fired) { fired = true; ready(); } };
    document.fonts.ready.then(go);
    setTimeout(go, 1200);
  } else {
    ready();
  }

  /* --- header condense --------------------------------------------------- */
  var head = document.getElementById('head');
  var railFill = document.getElementById('railFill');
  var ghosts = Array.prototype.slice.call(document.querySelectorAll('.ghost'));
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;

    if (head) head.classList.toggle('is-stuck', y > 24);

    if (railFill) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      railFill.style.height = (max > 0 ? Math.min(1, y / max) * 100 : 0) + '%';
    }

    /* the ghost words drift against the scroll — the one ambient move on
       the page, small enough to read as parallax rather than animation */
    if (!reduced) {
      for (var i = 0; i < ghosts.length; i++) {
        var g = ghosts[i];
        var r = g.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
        var p = (window.innerHeight - r.top) / (window.innerHeight + r.height); // 0 → 1
        g.style.transform = 'translate3d(' + ((p - 0.5) * -70).toFixed(1) + 'px,0,0)';
      }
    }
    ticking = false;
  }

  function requestScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }

  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);
  onScroll();

  /* --- scroll reveals ---------------------------------------------------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  }

  /* --- mobile drawer ------------------------------------------------------ */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  var drawerClose = document.getElementById('drawerClose');

  function setDrawer(open) {
    if (!drawer || !burger) return;
    drawer.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { (drawerClose || drawer).focus({ preventScroll: true }); }
    else { burger.focus({ preventScroll: true }); }
  }

  if (burger) burger.addEventListener('click', function () { setDrawer(true); });
  if (drawerClose) drawerClose.addEventListener('click', function () { setDrawer(false); });
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.classList.contains('drawer__link')) setDrawer(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) setDrawer(false);
  });

  /* --- the list ----------------------------------------------------------- */
  var form = document.getElementById('listForm');
  var msg = document.getElementById('formMsg');
  var input = document.getElementById('email');

  function say(text, state) {
    if (!msg) return;
    msg.textContent = text;
    msg.classList.remove('is-error', 'is-ok');
    msg.classList.toggle('is-on', Boolean(text));
    if (state) msg.classList.add(state);
  }

  if (form && input) {
    input.addEventListener('input', function () {
      if (msg && msg.classList.contains('is-error')) say('');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = input.value.trim();

      if (!value) {
        say('Enter an email address to join the list.', 'is-error');
        input.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        say('That address is missing something — check it and try again.', 'is-error');
        input.focus();
        return;
      }

      /* no endpoint is wired up yet — the confirmation is the design state */
      say('You are on the list. The preview lands 4 September.', 'is-ok');
      input.value = '';
      input.blur();
    });
  }
})();
