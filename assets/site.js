/* ══════════════════════════════════════════════════════════════
   HASBAL GLOBAL SOLUTIONS — site.js
   Loaded via <script defer> on every page.

   Contains:
   1. GA4 click tracking (Calendly, WhatsApp, Selar, Insights blog)
   2. Mobile menu: Escape closes + focus return
   3. Mobile menu: close on link click
   4. Mobile menu: body scroll lock while open

   Note: toggleMenu() is defined inline at the bottom of each HTML
   page and is NOT redefined here. The scroll-lock reacts to that
   function via MutationObserver so it works regardless of how the
   menu is opened or closed.
   ══════════════════════════════════════════════════════════════ */
(function(){
  'use strict';

  /* ─── GA4 event helper (safe if gtag isn't ready) ─── */
  function ev(name, params){
    if (typeof gtag === 'function') gtag('event', name, params);
  }

  /* ─── GA4 click tracking (event delegation) ─── */
  document.addEventListener('click', function(e){
    if (!e.target || !e.target.closest) return;
    var a = e.target.closest('a');
    if (!a || !a.href) return;

    var h = a.href;
    var pg = location.pathname;

    /* Calendly booking clicks */
    if (h.indexOf('calendly.com') > -1) {
      var label = h.indexOf('ops-audit') > -1          ? 'Business Consultation'
                : h.indexOf('excel-powerbi-trial') > -1 ? 'Training Trial'
                : 'Other';
      ev('booking_click', {
        event_category: 'Booking CTA',
        event_label: label,
        page: pg
      });
      return;
    }

    /* WhatsApp contact clicks */
    if (h.indexOf('wa.me') > -1) {
      ev('contact', {
        event_category: 'WhatsApp',
        contact_method: 'whatsapp',
        page: pg
      });
      return;
    }

    /* Selar product links */
    if (h.indexOf('selar.com') > -1) {
      ev('begin_checkout', {
        event_category: 'Course Purchase Intent',
        event_label: h,
        page: pg
      });
      return;
    }

    /* Insights blog outbound clicks */
    if (h.indexOf('blog.hasbal.com.ng') > -1) {
      ev('outbound_click', {
        event_category: 'Insights',
        event_label: h,
        page: pg
      });
    }
  });

  /* ─── Escape closes mobile menu and refocuses burger ─── */
  document.addEventListener('keydown', function(e){
    if (e.key !== 'Escape') return;
    var m = document.getElementById('mobileMenu');
    if (!m || !m.classList.contains('open')) return;
    m.classList.remove('open');
    var burger = document.querySelector('.nav-burger');
    if (burger && typeof burger.focus === 'function') burger.focus();
  });

  /* ─── Close mobile menu when any link inside it is clicked ─── */
  document.addEventListener('click', function(e){
    if (!e.target || !e.target.closest) return;
    var link = e.target.closest('.mobile-menu a');
    if (!link) return;
    var m = document.getElementById('mobileMenu');
    if (m) m.classList.remove('open');
  });

  /* ─── Body scroll lock while mobile menu is open ───
     Reacts to the inline toggleMenu() via MutationObserver,
     so it works no matter how the menu is opened or closed. */
  function initMenuScrollLock(){
    var m = document.getElementById('mobileMenu');
    if (!m) return;

    function setLock(open){
      document.body.style.overflow = open ? 'hidden' : '';
    }

    /* Apply current state in case menu is already open at load */
    setLock(m.classList.contains('open'));

    /* Watch class changes */
    if (typeof MutationObserver === 'function') {
      new MutationObserver(function(){
        setLock(m.classList.contains('open'));
      }).observe(m, { attributes: true, attributeFilter: ['class'] });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMenuScrollLock);
  } else {
    initMenuScrollLock();
  }

})();