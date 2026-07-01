/* ============================================================
   ANIMATIONS.JS — Scroll-triggered & micro-interaction effects
   Premium Wedding Invitation Template
   ============================================================ */

(function () {
  'use strict';

  /* ══════════════════════════════════
     SCROLL REVEAL (already bootstrapped
     in main.js, this extends stagger)
  ══════════════════════════════════ */
  function initStagger() {
    const staggerEls = document.querySelectorAll('.stagger');
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    staggerEls.forEach(el => io.observe(el));
  }
  initStagger();

  /* ══════════════════════════════════
     TILT EFFECT on cards
  ══════════════════════════════════ */
  function initTilt() {
    const tiltEls = document.querySelectorAll('.event-card, .gift-card, .person-card');
    tiltEls.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect   = el.getBoundingClientRect();
        const centerX = rect.left + rect.width  / 2;
        const centerY = rect.top  + rect.height / 2;
        const rotX = ((e.clientY - centerY) / (rect.height / 2)) * -4;
        const rotY = ((e.clientX - centerX) / (rect.width  / 2)) *  4;
        el.style.transform    = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
        el.style.willChange   = 'transform';
        el.style.transition   = 'transform 0.1s ease';
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform  = '';
        el.style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1)';
      });
    });
  }
  // Only on non-touch devices
  if (window.matchMedia('(hover: hover)').matches) initTilt();

  /* ══════════════════════════════════
     TYPING EFFECT on hero tagline
  ══════════════════════════════════ */
  function initTyping() {
    const el = document.querySelector('.hero-tagline');
    if (!el) return;
    const text = el.textContent;
    el.textContent = '';
    el.style.opacity = '1';
    let i = 0;
    const cursor = document.createElement('span');
    cursor.textContent = '|';
    cursor.style.cssText = 'color:var(--accent);animation:blink 1s step-end infinite;';
    el.appendChild(cursor);
    const style = document.createElement('style');
    style.textContent = `@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`;
    document.head.appendChild(style);

    setTimeout(() => {
      const iv = setInterval(() => {
        if (i < text.length) {
          el.insertBefore(document.createTextNode(text[i]), cursor);
          i++;
        } else {
          clearInterval(iv);
          setTimeout(() => cursor.remove(), 1200);
        }
      }, 42);
    }, 1600);
  }
  initTyping();

  /* ══════════════════════════════════
     CURSOR SPARKLE (desktop)
  ══════════════════════════════════ */
  function initCursorSparkle() {
    if (window.matchMedia('(hover: none)').matches) return;
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
      .sparkle {
        position: fixed; pointer-events: none; z-index: 9999;
        width: 8px; height: 8px; border-radius: 50%;
        background: var(--accent); opacity: 0.8;
        transform: translate(-50%, -50%);
        animation: sparkleFade 0.7s ease forwards;
      }
      @keyframes sparkleFade {
        0% { transform: translate(-50%,-50%) scale(1); opacity: 0.8; }
        100% { transform: translate(-50%,-50%) scale(0); opacity: 0; }
      }
    `;
    document.head.appendChild(sparkleStyle);

    let lastSparkle = 0;
    document.addEventListener('mousemove', (e) => {
      const now = Date.now();
      if (now - lastSparkle < 80) return;
      lastSparkle = now;
      const sp = document.createElement('div');
      sp.className = 'sparkle';
      sp.style.left = e.clientX + 'px';
      sp.style.top  = e.clientY + 'px';
      sp.style.width  = (Math.random() * 6 + 4) + 'px';
      sp.style.height = sp.style.width;
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 700);
    });
  }
  initCursorSparkle();

  /* ══════════════════════════════════
     TIMELINE LINE FILL on scroll
  ══════════════════════════════════ */
  function initTimelineFill() {
    const line = document.querySelector('.timeline-center-line');
    if (!line) return;
    const timeline = document.querySelector('.timeline');
    if (!timeline) return;
    line.style.transformOrigin = 'top';
    line.style.transform = 'scaleY(0)';
    line.style.transition = 'transform 1.2s cubic-bezier(0.16,1,0.3,1)';

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          line.style.transform = 'scaleY(1)';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    io.observe(timeline);
  }
  initTimelineFill();

  /* ══════════════════════════════════
     GALLERY ITEMS — entrance stagger
  ══════════════════════════════════ */
  function initGalleryEntrance() {
    const items = document.querySelectorAll('.gallery-item');
    const io = new IntersectionObserver(entries => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity   = '1';
            entry.target.style.transform = 'none';
          }, idx * 80);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    items.forEach(item => {
      item.style.opacity   = '0';
      item.style.transform = 'scale(0.94)';
      item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      io.observe(item);
    });
  }
  initGalleryEntrance();

  /* ══════════════════════════════════
     NUMBERS COUNT-UP animation
     (for any .count-up elements)
  ══════════════════════════════════ */
  function initCountUp() {
    const els = document.querySelectorAll('.count-up');
    const io  = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const target = parseFloat(entry.target.dataset.target || entry.target.textContent);
        const dec    = (entry.target.dataset.target || '').includes('.') ? 1 : 0;
        const dur    = 1800;
        const start  = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const prog    = Math.min(elapsed / dur, 1);
          const ease    = 1 - Math.pow(1 - prog, 3);
          entry.target.textContent = (target * ease).toFixed(dec);
          if (prog < 1) requestAnimationFrame(tick);
        };
        tick();
        io.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    els.forEach(el => io.observe(el));
  }
  initCountUp();

  /* ══════════════════════════════════
     FLOATING NAV LINK HOVER ink
  ══════════════════════════════════ */
  function initNavInk() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('mouseenter', () => {
        link.style.letterSpacing = '0.22em';
      });
      link.addEventListener('mouseleave', () => {
        link.style.letterSpacing = '';
      });
    });
  }
  initNavInk();

  /* ══════════════════════════════════
     SCROLL SNAP SECTIONS (subtle)
  ══════════════════════════════════ */
  // Lazy load images when in viewport
  function initLazyImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    if ('loading' in HTMLImageElement.prototype) return; // native lazy supported
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) img.src = img.dataset.src;
          io.unobserve(img);
        }
      });
    });
    images.forEach(img => io.observe(img));
  }
  initLazyImages();

  /* ══════════════════════════════════
     SECTION BACKGROUND PARALLAX
     (subtle depth on couple bg)
  ══════════════════════════════════ */
  function initSectionParallax() {
    const wishesBg = document.querySelector('.wishes-bg');
    if (!wishesBg) return;
    window.addEventListener('scroll', () => {
      const section = document.getElementById('wishes');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const offset = rect.top * 0.08;
      wishesBg.style.transform = `translateY(${offset}px)`;
    }, { passive: true });
  }
  initSectionParallax();

  /* ══════════════════════════════════
     HERO BTN HOVER RIPPLE
  ══════════════════════════════════ */
  function initRipple() {
    const btns = document.querySelectorAll('.btn-primary, .btn-outline');
    btns.forEach(btn => {
      btn.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect   = btn.getBoundingClientRect();
        const size   = Math.max(rect.width, rect.height) * 2;
        ripple.style.cssText = `
          position:absolute; border-radius:50%; background:rgba(255,255,255,0.3);
          width:${size}px; height:${size}px; pointer-events:none;
          left:${e.clientX - rect.left - size/2}px;
          top:${e.clientY - rect.top - size/2}px;
          transform:scale(0); animation:rippleEffect 0.6s ease;
        `;
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      });
    });
    const rStyle = document.createElement('style');
    rStyle.textContent = `@keyframes rippleEffect{to{transform:scale(1);opacity:0}}`;
    document.head.appendChild(rStyle);
  }
  initRipple();

  /* ══════════════════════════════════
     ACTIVE SECTION NAV INDICATOR
     (dot highlight in mobile overlay)
  ══════════════════════════════════ */
  // Already handled in main.js via scroll listener
  // This module focuses purely on visual effects

  console.log('%c✨ Premium Wedding Template — Animations Loaded', 
    'color:#c8a96e;font-family:Georgia,serif;font-size:14px;font-style:italic');

})();
