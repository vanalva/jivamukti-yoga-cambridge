/* ==========================================================================
   Jivamukti Yoga Dusseldorf - Main JavaScript
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     1. FADE CAROUSEL
     ======================================================================== */

  function initCarousel() {
    var wrap = document.querySelector('.carousel_wrap');
    if (!wrap) return;

    var images = wrap.querySelectorAll('.carousel_fade_img');
    var track = wrap.querySelector('.carousel_text_track');
    var panels = wrap.querySelectorAll('.carousel_slide_content');
    var progressBar = wrap.querySelector('.carousel_progress_bar');
    var btnPrev = wrap.querySelector('.carousel_btn_prev');
    var btnNext = wrap.querySelector('.carousel_btn_next');
    var total = panels.length;
    var current = 0;
    var autoplayDuration = 7000;
    var timer;

    function goTo(idx) {
      current = ((idx % total) + total) % total;
      images.forEach(function (img) {
        img.classList.toggle('is-active', Number(img.dataset.slide) === current);
      });
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      if (progressBar) {
        progressBar.style.width = ((current + 1) / total) * 100 + '%';
      }
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function startAutoplay() {
      clearInterval(timer);
      timer = setInterval(next, autoplayDuration);
    }

    if (btnNext) btnNext.addEventListener('click', function () { next(); startAutoplay(); });
    if (btnPrev) btnPrev.addEventListener('click', function () { prev(); startAutoplay(); });

    goTo(0);
    startAutoplay();
  }

  /* ========================================================================
     2. FEATURE CARD TOGGLES
     ======================================================================== */

  function initFeatureCards() {
    var toggles = document.querySelectorAll('.feature_card_toggle');
    if (!toggles.length) return;

    toggles.forEach(function (toggle) {
      toggle.addEventListener('click', function () {
        var card = toggle.closest('.feature_card_wrap');
        var content = card.querySelector('.feature_card_content');
        var imageWrap = card.querySelector('.feature_card_image_wrap');
        var isOpen = toggle.getAttribute('aria-expanded') === 'true';

        // Close all other cards (mutual exclusion)
        toggles.forEach(function (otherToggle) {
          if (otherToggle === toggle) return;
          var otherCard = otherToggle.closest('.feature_card_wrap');
          var otherContent = otherCard.querySelector('.feature_card_content');
          var otherImage = otherCard.querySelector('.feature_card_image_wrap');

          otherToggle.setAttribute('aria-expanded', 'false');
          otherContent.hidden = true;
          otherImage.classList.remove('is-collapsed');
        });

        // Toggle current card
        toggle.setAttribute('aria-expanded', String(!isOpen));
        content.hidden = isOpen;
        if (imageWrap) {
          imageWrap.classList.toggle('is-collapsed', !isOpen);
        }
      });
    });
  }

  /* ========================================================================
     3. HORIZONTAL TOGGLE (Classes Section)
     ======================================================================== */

  function initHorizontalToggle() {
    var tabs = document.querySelectorAll('.htoggle_tab');
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var index = tab.getAttribute('data-htoggle');

        // Deactivate all
        tabs.forEach(function (t) { t.classList.remove('is-active'); });
        document.querySelectorAll('.htoggle_content').forEach(function (c) {
          c.classList.remove('is-active');
        });

        // Activate clicked
        tab.classList.add('is-active');
        var content = document.querySelector('[data-htoggle-content="' + index + '"]');
        if (content) content.classList.add('is-active');
      });
    });
  }

  /* ========================================================================
     4. CONTACT FORM
     ======================================================================== */

  function initContactForm() {
    var form = document.querySelector('.contact_form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var successWrap = document.querySelector('.form_success_wrap');
      if (successWrap) {
        form.hidden = true;
        successWrap.hidden = false;
      }
    });
  }

  /* ========================================================================
     5. GUTSCHEIN MODAL
     ======================================================================== */

  function initGutscheinModal() {
    var modal = document.getElementById('gutscheinModal');
    if (!modal) return;

    var iframe = modal.querySelector('.gutschein_modal_iframe');
    var closeBtn = modal.querySelector('[data-close-gutschein]');

    function openModal(e) {
      e.preventDefault();
      // Lazy-load iframe src only if an iframe exists (placeholder modal has none).
      if (iframe && iframe.src === 'about:blank' && iframe.dataset.src) {
        iframe.src = iframe.dataset.src;
      }
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    // Bind all gutschein links (desktop + mobile nav)
    document.querySelectorAll('a[href="#gutschein"]').forEach(function (link) {
      link.addEventListener('click', openModal);
    });

    closeBtn.addEventListener('click', closeModal);

    modal.querySelector('.gutschein_modal_backdrop').addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }

  /* ========================================================================
     4b. MOBILE NAVIGATION (self-contained — static export lacks Webflow IX)
     ======================================================================== */

  function initMobileNav() {
    var wrap = document.querySelector('.nav_mobile_wrap');
    if (!wrap) return;
    var menu = wrap.querySelector('.nav_mobile_menu_wrap');

    // Hamburger toggles the whole panel.
    wrap.querySelectorAll('.nav_button_wrap').forEach(function (btn) {
      btn.addEventListener('click', function () {
        wrap.classList.toggle('is-menu-open');
      });
    });

    if (!menu) return;

    // Each dropdown group expands/collapses in place (accordion).
    menu.querySelectorAll('.nav_dropdown_component .w-dropdown-toggle').forEach(function (toggle) {
      toggle.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggle.closest('.nav_dropdown_component').classList.toggle('is-dd-open');
      });
    });

    // Tapping a real link closes the menu.
    menu.querySelectorAll('a[href]').forEach(function (link) {
      if (link.classList.contains('w-dropdown-toggle')) return;
      link.addEventListener('click', function () {
        wrap.classList.remove('is-menu-open');
      });
    });
  }

  /* ========================================================================
     INIT
     ======================================================================== */

  document.addEventListener('DOMContentLoaded', function () {
    initCarousel();
    initFeatureCards();
    initHorizontalToggle();
    initContactForm();
    initGutscheinModal();
    initMobileNav();
  });

})();


/* ========================================================================
   INFINITE MARQUEE (ported from piri-piri) — clone-and-wrap, hover-pause, drag
   ======================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll("[data-marquee='component']").forEach(function (comp, index) {
    if (comp.dataset.marqueeInit) return;
    comp.dataset.marqueeInit = 'true';
    setTimeout(function () { initMarquee(comp); }, index * 120);
  });

  function initMarquee(comp) {
    var el = comp.querySelector('.marquee_element');
    var list = comp.querySelector('.marquee_list');
    if (!el || !list) return;
    if (el.getAttribute('data-marquee-mode') !== 'true') return;

    var dirBool = el.getAttribute('data-marquee-direction') === 'true';
    var speedMs = parseInt(el.getAttribute('data-marquee-speed'), 10) || 30000;
    var hoverPause = el.getAttribute('data-marquee-hover-pause') === 'true';
    var hoverEase = el.getAttribute('data-marquee-hover-ease') === 'true';
    var respectPRM = el.getAttribute('data-marquee-respect-prm') === 'true';
    var draggableEnabled = el.getAttribute('data-marquee-draggable') === 'true';
    var reduceMotion = respectPRM && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    el.classList.add('is-marquee');

    var packDistance = 0, offset = 0, targetPxPerMs = 0, currentPxPerMs = 0;
    var playing = true, rafId = 0, lastTime = 0;
    var dragging = false, lastPointerX = 0, dragMoved = 0;
    var CLICK_SUPPRESS_PX = 3;

    function measureAndClone() {
      [].slice.call(list.querySelectorAll('.marquee-clone')).forEach(function (n) { n.remove(); });
      var items = [].slice.call(list.children).filter(function (n) { return !n.classList.contains('marquee-clone'); });
      if (!items.length) return 0;
      var first = items[0], last = items[items.length - 1];
      var dist = Math.round((last.offsetLeft + last.offsetWidth) - first.offsetLeft);
      var need = Math.max(1, Math.ceil((comp.offsetWidth * 2) / Math.max(dist, 1)));
      for (var k = 0; k < need; k++) {
        items.forEach(function (n) { var c = n.cloneNode(true); c.classList.add('marquee-clone'); list.appendChild(c); });
      }
      if (dirBool) {
        for (var i = items.length - 1; i >= 0; i--) { var c2 = items[i].cloneNode(true); c2.classList.add('marquee-clone'); list.insertBefore(c2, list.firstChild); }
      }
      offset = dirBool ? -dist + 0.001 : -0.001;
      list.style.transform = 'translate3d(' + offset + 'px,0,0)';
      return dist;
    }
    function setSpeed() {
      var cycle = reduceMotion ? Math.max(1, speedMs) * 3 : Math.max(1, speedMs);
      var v = packDistance / cycle;
      targetPxPerMs = dirBool ? v : -v;
      if (!hoverEase) currentPxPerMs = targetPxPerMs;
    }
    function wrapOffset(span) {
      if (dirBool) { while (offset >= 0) offset -= span; while (offset < -span) offset += span; }
      else { while (offset <= -span) offset += span; while (offset > 0) offset -= span; }
    }
    function tick(now) {
      if (!lastTime) lastTime = now;
      var dt = Math.min(now - lastTime, 100); lastTime = now;
      if (hoverEase) currentPxPerMs += (targetPxPerMs - currentPxPerMs) * 0.15;
      var velocity = hoverEase ? currentPxPerMs : targetPxPerMs;
      if ((playing && !dragging) || hoverEase) {
        offset += velocity * dt;
        if (packDistance > 0) wrapOffset(packDistance);
        list.style.transform = 'translate3d(' + Math.round(offset) + 'px,0,0)';
      }
      rafId = requestAnimationFrame(tick);
    }
    function start() { cancelAnimationFrame(rafId); lastTime = 0; rafId = requestAnimationFrame(tick); }
    function pause() { playing = false; targetPxPerMs = 0; if (!hoverEase) currentPxPerMs = 0; }
    function resume() { playing = true; setSpeed(); }

    if (hoverPause) {
      el.addEventListener('mouseenter', function () { if (!dragging) pause(); });
      el.addEventListener('mouseleave', function () { if (!dragging) resume(); });
    }
    if (draggableEnabled) {
      comp.addEventListener('click', function (e) { if (dragMoved > CLICK_SUPPRESS_PX) { e.stopPropagation(); e.preventDefault(); } }, true);
      var move = function (e) {
        if (!dragging) return;
        var x = e.clientX != null ? e.clientX : 0;
        var dx = x - lastPointerX; lastPointerX = x; dragMoved += Math.abs(dx);
        offset += dx; if (packDistance > 0) wrapOffset(packDistance);
        list.style.transform = 'translate3d(' + offset + 'px,0,0)';
      };
      var up = function () { dragging = false; el.classList.remove('is-dragging'); resume(); window.removeEventListener('pointermove', move); };
      el.addEventListener('pointerdown', function (e) {
        dragging = true; dragMoved = 0; lastPointerX = e.clientX != null ? e.clientX : 0;
        el.classList.add('is-dragging'); pause();
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up, { once: true });
        window.addEventListener('pointercancel', up, { once: true });
      });
    }

    var t;
    function rebuild() { packDistance = measureAndClone(); setSpeed(); }
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(rebuild, 120); }, { passive: true });

    function initAnim() {
      var check = function () { if (comp.offsetWidth > 0) { rebuild(); start(); } else requestAnimationFrame(check); };
      (document.fonts ? document.fonts.ready.catch(function () {}) : Promise.resolve()).then(check);
    }
    initAnim();
  }
});
