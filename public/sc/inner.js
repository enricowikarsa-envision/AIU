/* AIU inner pages: stacking cards, program builder, stage stepper, industry selector,
   case story tabs, and icons that draw in. Each part runs only if its markup is on the page. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$ = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };

  /* tablist helper: buttons[role=tab] select panels; arrows move between tabs */
  function tabs(list, onSelect) {
    var bs = $$('[role="tab"]', list);
    function select(i, focus) {
      bs.forEach(function (b, k) {
        var on = k === i;
        b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1;
        var p = document.getElementById(b.getAttribute('aria-controls'));
        if (p) { if (on) p.removeAttribute('hidden'); else p.setAttribute('hidden', ''); }
      });
      if (focus) bs[i].focus();
      if (onSelect) onSelect(i);
    }
    bs.forEach(function (b, k) {
      b.addEventListener('click', function () { select(k); });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (e.key === 'Home') d = -k; if (e.key === 'End') d = bs.length - 1 - k;
        if (!d) return; e.preventDefault(); select((k + d + bs.length) % bs.length, true);
      });
    });
    return { select: select, buttons: bs };
  }

  /* 1. stacking cards: a card shrinks and dims slightly as the next one slides over it */
  var stacks = $$('[data-stack]');
  function stackFx() {
    stacks.forEach(function (st) {
      var cards = [].slice.call(st.children);
      cards.forEach(function (c, i) {
        var next = cards[i + 1], s = 1, o = 1;
        if (next) {
          var top = parseFloat(getComputedStyle(c).top) || 0;
          var p = clamp(1 - (next.getBoundingClientRect().top - top) / Math.max(1, c.offsetHeight));
          s = 1 - p * 0.05; o = 1 - p * 0.3;
        }
        c.style.transform = s < 1 ? 'scale(' + s.toFixed(4) + ')' : '';
        c.style.filter = o < 1 ? 'brightness(' + (0.9 + o * 0.1).toFixed(3) + ')' : '';
      });
    });
  }

  /* 2. format time bars fill once in view; vault icons draw once in view */
  if ('IntersectionObserver' in window) {
    var once = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); once.unobserve(e.target); } });
    }, { threshold: 0.35 });
    $$('.fcard, .vault, .ind__rows').forEach(function (el) { once.observe(el); });
  } else $$('.fcard, .vault, .ind__rows').forEach(function (el) { el.classList.add('is-in'); });

  /* 3. program builder: hours, suggested format, and the format index sent to the proposal form */
  $$('form[data-mb]').forEach(function (form) {
    var cfg = JSON.parse(form.getAttribute('data-mb'));
    var hrs = form.querySelector('.mb__hrs'), fmt = form.querySelector('.mb__fmt'), f = form.querySelector('input[name="f"]');
    function rate() {
      var on = $$('input[name="m"]', form).filter(function (x) { x.closest('.mb__mod').classList.toggle('is-on', x.checked); return x.checked; }).length;
      if (!on) { hrs.textContent = '0'; fmt.textContent = cfg.pick; f.value = ''; return; }
      var hi = on * 2, k = hi <= 2 ? 0 : hi <= 4 ? 1 : hi <= 7 ? 2 : 3;
      hrs.textContent = on + ' ' + cfg.to + ' ' + hi;
      fmt.textContent = cfg.sug + ': ' + cfg.formats[k];
      f.value = String(k);
    }
    form.addEventListener('change', rate); rate();
  });

  /* 4. stage stepper: pinned section, scroll position picks the stage */
  $$('[data-stepper]').forEach(function (sec) {
    var nums = $$('.stepper__num', sec), panels = $$('.stepper__panel', sec), bs = $$('[role="tab"]', sec), active = 0;
    function set(i) {
      if (i === active) return; active = i;
      nums.forEach(function (n, k) { n.classList.toggle('is-on', k === i); });
      panels.forEach(function (p, k) { p.classList.toggle('is-on', k === i); });
      bs.forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); b.tabIndex = k === i ? 0 : -1; });
      sec.setAttribute('data-light', [0, 3, 1, 2][i]);
    }
    function go(k) {
      var travel = sec.offsetHeight - innerHeight;
      scrollTo({ top: sec.getBoundingClientRect().top + scrollY + travel * (k + 0.5) / 4, behavior: reduce ? 'auto' : 'smooth' });
      set(k);
    }
    bs.forEach(function (b, k) {
      b.addEventListener('click', function () { go(k); });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return; e.preventDefault(); var n = (k + d + 4) % 4; bs[n].focus(); go(n);
      });
    });
    sec._step = function () {
      var r = sec.getBoundingClientRect(), travel = sec.offsetHeight - innerHeight;
      if (travel <= 0) return;
      var p = clamp(-r.top / travel);
      sec.style.setProperty('--sp', p.toFixed(4));
      set(Math.min(3, Math.floor(p * 4)));
    };
  });
  var steppers = $$('[data-stepper]');

  /* 5. industry selector, with deep links (#insurance, #legal ...) from the homepage */
  $$('[data-isel]').forEach(function (box) {
    var list = box.querySelector('[role="tablist"]');
    var t = tabs(list, function (i) {
      var b = t.buttons[i];
      // keep the active tab visible in the horizontal list on phones
      if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: b.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' });
      var p = document.getElementById(b.getAttribute('aria-controls'));
      if (p && !reduce) p.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
    });
    function fromHash() {
      var id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
      var k = t.buttons.map(function (b) { return b.getAttribute('aria-controls'); }).indexOf(id);
      if (k < 0) return;
      t.select(k);
      var y = box.getBoundingClientRect().top + scrollY - 88;
      scrollTo({ top: y, behavior: 'auto' });
    }
    fromHash(); addEventListener('hashchange', fromHash);
  });

  /* 6. case study story tabs: Challenge, Built, Result */
  $$('[data-ccard] .ccard__flip').forEach(function (list) { tabs(list); });

  /* scroll loop */
  var ticking = false;
  function frame() {
    ticking = false;
    if (!reduce) stackFx();
    steppers.forEach(function (s) { s._step(); });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  if (stacks.length || steppers.length) {
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    frame();
  }
})();
