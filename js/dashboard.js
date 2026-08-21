(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Loading screen ------------------------------------------------------ */
  (function () {
    var loadScreen = document.getElementById('loadScreen');
    if (!loadScreen) return;

    var minVisible = prefersReducedMotion ? 0 : 650;
    var shownAt = Date.now();

    function dismiss() {
      var wait = Math.max(minVisible - (Date.now() - shownAt), 0);
      setTimeout(function () {
        loadScreen.classList.add('is-hidden');
        loadScreen.setAttribute('aria-hidden', 'true');
        setTimeout(function () { loadScreen.remove(); }, 550);
      }, wait);
    }

    if (document.readyState === 'complete') {
      dismiss();
    } else {
      window.addEventListener('load', dismiss);
      setTimeout(dismiss, 3000);
    }
  })();

  function formatNumber(value, decimals) {
    return value.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  /* ---- Animated stat counters -------------------------------------------- */
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-target'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1200;
    var start = null;

    if (prefersReducedMotion) {
      el.textContent = prefix + formatNumber(target, decimals) + suffix;
      return;
    }

    function step(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + formatNumber(eased * target, decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  document.querySelectorAll('[data-counter]').forEach(animateCounter);

  /* ---- Progress meters --------------------------------------------------- */
  window.requestAnimationFrame(function () {
    setTimeout(function () {
      document.querySelectorAll('.meter__fill[data-width]').forEach(function (fill) {
        fill.style.width = fill.getAttribute('data-width') + '%';
      });
    }, 100);
  });

  /* ---- Chart range toggle (visual only, demo data) ------------------------ */
  document.querySelectorAll('.chart-range').forEach(function (group) {
    group.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        group.querySelectorAll('button').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
      });
    });
  });

  /* ---- Sticky header scroll shadow ----------------------------------------- */
  var dashHeader = document.querySelector('.dash-header');

  if (dashHeader) {
    var updateHeaderShadow = function () {
      dashHeader.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    updateHeaderShadow();
    window.addEventListener('scroll', updateHeaderShadow, { passive: true });
  }
})();
