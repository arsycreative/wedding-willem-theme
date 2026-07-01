/* ============================================================
   MAIN.JS — Core functionality
   Premium Wedding Invitation Template
   ============================================================ */

(function () {
  'use strict';

  /* ══════════════════════════════════
     DATABASE CONFIGURATION
  ══════════════════════════════════ */
  // Paste your Google Sheets Web App URL here
  const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbzjVWXvCkA3QY8N7_tnkqLhpTXUWFYYWNajCJigbFZuU9FuMu2psTSLljWRvvkG14-R7w/exec'; 

  /* ══════════════════════════════════
     LOADING SCREEN
  ══════════════════════════════════ */
  const loadingScreen   = document.getElementById('loading-screen');
  const loadingProgress = document.querySelector('.loading-progress');
  let loadProgress = 0;

  const loadInterval = setInterval(() => {
    loadProgress += Math.random() * 18 + 5;
    if (loadProgress >= 100) {
      loadProgress = 100;
      clearInterval(loadInterval);
      const btnEnter = document.getElementById('btn-enter');
      if (btnEnter) {
        btnEnter.style.display = 'inline-block';
        setTimeout(() => { btnEnter.style.opacity = '1'; btnEnter.style.transform = 'translateY(0)'; }, 50);
        btnEnter.addEventListener('click', () => {
          loadingScreen.classList.add('hidden');
          document.body.style.overflow = '';
          triggerConfetti();
          document.dispatchEvent(new CustomEvent('invitationOpened'));
        });
      } else {
        setTimeout(() => {
          loadingScreen.classList.add('hidden');
          document.body.style.overflow = '';
          triggerConfetti();
          document.dispatchEvent(new CustomEvent('invitationOpened'));
        }, 400);
      }
    }
    if (loadingProgress) loadingProgress.style.width = loadProgress + '%';
  }, 120);

  document.body.style.overflow = 'hidden';

  window.addEventListener('load', () => {
    loadProgress = 100;
    if (loadingProgress) loadingProgress.style.width = '100%';
  });

  /* ══════════════════════════════════
     SCROLL OBSERVERS
  ══════════════════════════════════ */
  function initRevealObserver() {
    const targets = document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-left, .reveal-right');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Respect animation-delay set via inline style
          const delay = entry.target.style.animationDelay || '0s';
          const ms = parseFloat(delay) * 1000;
          setTimeout(() => entry.target.classList.add('in'), ms);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    targets.forEach(el => {
      // Skip hero children — they use CSS animation directly
      if (!el.closest('.hero-section')) io.observe(el);
      else el.classList.add('in');
    });
  }
  initRevealObserver();

  /* ══════════════════════════════════
     FLOATING NAV — scroll behaviour
  ══════════════════════════════════ */
  const floatingNav  = document.getElementById('floating-nav');
  const progressBar  = document.getElementById('progress-bar');
  const scrollTopBtn = document.getElementById('scroll-top');
  const navLinks     = document.querySelectorAll('.nav-link');
  const sections     = document.querySelectorAll('section[id]');

  function updateNav() {
    const scrollY   = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPct = Math.min(100, (scrollY / docHeight) * 100);

    // Scrolled class
    if (scrollY > 60) floatingNav.classList.add('scrolled');
    else floatingNav.classList.remove('scrolled');

    // Progress bar
    if (progressBar) progressBar.style.width = scrollPct + '%';

    // Scroll-top button
    if (scrollTopBtn) {
      if (scrollY > 400) scrollTopBtn.classList.add('visible');
      else scrollTopBtn.classList.remove('visible');
    }

    // Active nav link
    let currentSection = '';
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop - 100) currentSection = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.dataset.section === currentSection) link.classList.add('active');
    });
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // Scroll to top
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ══════════════════════════════════
     MOBILE NAV
  ══════════════════════════════════ */
  const hamburger          = document.getElementById('hamburger');
  const mobileNavOverlay   = document.getElementById('mobile-nav-overlay');
  const mobileClose        = document.getElementById('mobile-close');
  const mobileLinks        = document.querySelectorAll('.mobile-link');

  function openMobileNav()  { mobileNavOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeMobileNav() { mobileNavOverlay.classList.remove('open'); document.body.style.overflow = ''; }

  if (hamburger)        hamburger.addEventListener('click', openMobileNav);
  if (mobileClose)      mobileClose.addEventListener('click', closeMobileNav);
  mobileLinks.forEach(link => link.addEventListener('click', closeMobileNav));

  // Close on escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeMobileNav();
      closeLightbox();
    }
  });

  /* ══════════════════════════════════
     SMOOTH ANCHOR SCROLL
  ══════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 64; // nav height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ══════════════════════════════════
     COUNTDOWN TIMER
  ══════════════════════════════════ */
  /* ← CUSTOMIZE: Change wedding date here */
  const WEDDING_DATE = new Date('2026-06-14T10:00:00');

  const cntDays    = document.getElementById('cnt-days');
  const cntHours   = document.getElementById('cnt-hours');
  const cntMins    = document.getElementById('cnt-minutes');
  const cntSecs    = document.getElementById('cnt-seconds');
  let prevVals     = {};

  function pad(n) { return String(n).padStart(2, '0'); }

  function flipNumber(el, newVal, key) {
    if (prevVals[key] !== newVal) {
      el.classList.remove('flip');
      void el.offsetWidth; // reflow
      el.classList.add('flip');
      el.textContent = newVal;
      prevVals[key] = newVal;
    }
  }

  function updateCountdown() {
    const now  = new Date();
    const diff = WEDDING_DATE - now;
    if (diff <= 0) {
      if (cntDays) cntDays.textContent = '00';
      if (cntHours) cntHours.textContent = '00';
      if (cntMins) cntMins.textContent = '00';
      if (cntSecs) cntSecs.textContent = '00';
      return;
    }
    const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs  = Math.floor((diff % (1000 * 60)) / 1000);

    if (cntDays)  flipNumber(cntDays,  pad(days),  'days');
    if (cntHours) flipNumber(cntHours, pad(hours), 'hours');
    if (cntMins)  flipNumber(cntMins,  pad(mins),  'mins');
    if (cntSecs)  flipNumber(cntSecs,  pad(secs),  'secs');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ══════════════════════════════════
     PARALLAX HERO BG
  ══════════════════════════════════ */
  const heroBg = document.getElementById('hero-bg');
  const storyParallax = document.getElementById('story-parallax');
  const quoteParallax = document.getElementById('quote-parallax');

  function updateParallax() {
    const sy = window.scrollY;
    if (heroBg) heroBg.style.transform = `translateY(${sy * 0.35}px)`;
    if (storyParallax) {
      const storyEl = document.getElementById('story');
      if (storyEl) {
        const rect = storyEl.getBoundingClientRect();
        storyParallax.style.transform = `translateY(${-rect.top * 0.15}px)`;
      }
    }
    if (quoteParallax) {
      const quoteEl = document.querySelector('.quote-section');
      if (quoteEl) {
        const rect = quoteEl.getBoundingClientRect();
        quoteParallax.style.transform = `translateY(${-rect.top * 0.2}px)`;
      }
    }
  }
  window.addEventListener('scroll', updateParallax, { passive: true });

  /* ══════════════════════════════════
     FLOATING PARTICLES (hero)
  ══════════════════════════════════ */
  const particlesContainer = document.getElementById('particles-container');
  if (particlesContainer) {
    const count = window.innerWidth < 768 ? 12 : 24;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size     = Math.random() * 4 + 1;
      const duration = Math.random() * 15 + 12;
      const delay    = Math.random() * 10;
      const left     = Math.random() * 100;
      p.style.cssText = `
        width:${size}px; height:${size}px;
        left:${left}%;
        animation-duration:${duration}s;
        animation-delay:${delay}s;
        opacity:${Math.random() * 0.5 + 0.1};
      `;
      particlesContainer.appendChild(p);
    }
  }

  /* ══════════════════════════════════
     GALLERY FILTER + LIGHTBOX
  ══════════════════════════════════ */
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox     = document.getElementById('lightbox');
  const lightboxImg  = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let currentLightboxIdx = 0;
  let visibleItems = [];

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      galleryItems.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        if (match) {
          item.classList.remove('filter-hide');
          item.classList.remove('hidden');
        } else {
          item.classList.add('filter-hide');
          setTimeout(() => item.classList.add('hidden'), 500);
        }
      });

      visibleItems = [...galleryItems].filter(i => !i.classList.contains('hidden'));
    });
  });

  // Init visible
  visibleItems = [...galleryItems];

  // Open lightbox
  document.querySelectorAll('.gallery-zoom').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = btn.closest('.gallery-item');
      const idx  = parseInt(item.dataset.index) || 0;
      openLightbox(idx);
    });
  });

  function openLightbox(idx) {
    currentLightboxIdx = idx;
    const item = document.querySelector(`.gallery-item[data-index="${idx}"]`);
    if (!item) return;
    const img = item.querySelector('img');
    if (img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
    }
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function lightboxNavigate(dir) {
    const allItems = [...document.querySelectorAll('.gallery-item:not(.hidden)')];
    const cur = allItems.findIndex(i => parseInt(i.dataset.index) === currentLightboxIdx);
    const next = (cur + dir + allItems.length) % allItems.length;
    const nextIdx = parseInt(allItems[next].dataset.index);
    openLightbox(nextIdx);
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev)  lightboxPrev.addEventListener('click', () => lightboxNavigate(-1));
  if (lightboxNext)  lightboxNext.addEventListener('click', () => lightboxNavigate(1));
  if (lightbox)      lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  // Keyboard navigate
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'ArrowLeft')  lightboxNavigate(-1);
    if (e.key === 'ArrowRight') lightboxNavigate(1);
  });

  /* ══════════════════════════════════
     RSVP FORM
  ══════════════════════════════════ */
  const rsvpForm    = document.getElementById('rsvp-form');
  const rsvpSuccess = document.getElementById('rsvp-success');
  const rsvpSubmit  = document.getElementById('rsvp-submit');
  const rsvpReset   = document.getElementById('rsvp-reset');
  const successName = document.getElementById('success-name');

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('rsvp-name').value.trim();
      if (!name) { shake(document.getElementById('rsvp-name')); return; }
      const email = document.getElementById('rsvp-email').value.trim();
      if (!email || !email.includes('@')) { shake(document.getElementById('rsvp-email')); return; }

      // Show loading
      const btnText    = rsvpSubmit.querySelector('.btn-text');
      const btnLoading = rsvpSubmit.querySelector('.btn-loading');
      const btnIcon    = rsvpSubmit.querySelector('.btn-icon');
      if (btnText) btnText.style.display = 'none';
      if (btnLoading) btnLoading.style.display = 'inline-flex';
      if (btnIcon) btnIcon.style.display = 'none';
      rsvpSubmit.disabled = true;

      // DB Integration (Google Sheets or Formspree)
      const actionUrl = rsvpForm.getAttribute('action');
      if (GOOGLE_SHEETS_URL) {
        try {
          const formData = new URLSearchParams();
          formData.append('type', 'rsvp');
          formData.append('name', name);
          formData.append('email', email);
          formData.append('guests', document.getElementById('rsvp-guest').value);
          const attNode = rsvpForm.querySelector('input[name="attendance"]:checked');
          formData.append('attendance', attNode ? attNode.value : '');
          await fetch(GOOGLE_SHEETS_URL, { method: 'POST', body: formData, mode: 'no-cors' });
        } catch(e) { console.error('RSVP failed', e); }
      } else if (actionUrl && !actionUrl.includes('YOUR_FORM_ID')) {
        try {
          await fetch(actionUrl, { method: 'POST', body: new FormData(rsvpForm), headers: {'Accept': 'application/json'} });
        } catch(e) { console.error('RSVP submission failed', e); }
      } else {
        // Simulate API call for demo
        await new Promise(res => setTimeout(res, 1800));
      }

      // Show success
      rsvpForm.querySelectorAll('.form-group, .rsvp-form-grid, .form-group--attendance, .rsvp-events-check, .form-footer')
              .forEach(el => el.style.display = 'none');
      if (successName) successName.textContent = name.split(' ')[0];
      rsvpSuccess.style.display = 'block';
      triggerConfetti();

      // Save to localStorage
      const entry = { name, email, ts: new Date().toISOString() };
      const saved = JSON.parse(localStorage.getItem('rsvpEntries') || '[]');
      saved.push(entry);
      localStorage.setItem('rsvpEntries', JSON.stringify(saved));
    });
  }

  if (rsvpReset) {
    rsvpReset.addEventListener('click', () => {
      rsvpForm.reset();
      rsvpSuccess.style.display = 'none';
      rsvpForm.querySelectorAll('.form-group, .rsvp-form-grid, .form-group--attendance, .rsvp-events-check, .form-footer')
              .forEach(el => el.style.display = '');
      const btnText    = rsvpSubmit?.querySelector('.btn-text');
      const btnLoading = rsvpSubmit?.querySelector('.btn-loading');
      const btnIcon    = rsvpSubmit?.querySelector('.btn-icon');
      if (btnText)    btnText.style.display = '';
      if (btnLoading) btnLoading.style.display = 'none';
      if (btnIcon)    btnIcon.style.display = '';
      if (rsvpSubmit) rsvpSubmit.disabled = false;
    });
  }

  function shake(el) {
    el.classList.add('shake');
    el.addEventListener('animationend', () => el.classList.remove('shake'), { once: true });
    el.focus();
  }

  /* ══════════════════════════════════
     WISHES / GUESTBOOK
  ══════════════════════════════════ */
  const wishForm    = document.getElementById('wish-form');
  const wishesList  = document.getElementById('wishes-list');

  // Load saved wishes via JSONP to bypass CORS on localhost
  function loadWishes() {
    if (GOOGLE_SHEETS_URL) {
      window.handleGoogleWishes = function(data) {
        if (wishesList) wishesList.innerHTML = ''; // clear demo data
        data.forEach(w => renderWish(w, false));
      };
      const script = document.createElement('script');
      script.src = GOOGLE_SHEETS_URL + '?type=wishes&callback=handleGoogleWishes';
      script.onerror = loadLocalWishesFallback;
      document.body.appendChild(script);
    } else {
      loadLocalWishesFallback();
    }
  }

  function loadLocalWishesFallback() {
    const saved = JSON.parse(localStorage.getItem('guestWishes') || '[]');
    saved.forEach(w => renderWish(w, false));
  }

  function renderWish(data, isNew = true) {
    if (!wishesList) return;
    const card = document.createElement('div');
    card.className = 'wish-card' + (isNew ? ' new-wish' : '');
    const initial = data.name ? data.name[0].toUpperCase() : '?';
    const timeAgo = data.ts ? getTimeAgo(new Date(data.ts)) : 'Just now';
    const likes   = data.likes || 0;
    
    card.innerHTML = `
      <div class="wish-header">
        <div class="wish-avatar">${initial}</div>
        <div>
          <div class="wish-name">${escHtml(data.name)}</div>
          <div class="wish-meta">${escHtml(data.relation || 'Guest')} · ${timeAgo}</div>
        </div>
        <div class="wish-heart"><button class="like-btn${likes > 0 ? ' liked' : ''}" type="button" aria-label="Like">❤️ <span class="like-count">${likes}</span></button></div>
      </div>
      <p class="wish-text">"${escHtml(data.wish)}"</p>
    `;
    wishesList.insertBefore(card, wishesList.firstChild);

    const likeBtn = card.querySelector('.like-btn');
    likeBtn.addEventListener('click', () => {
      if (likeBtn.classList.contains('liked')) return;
      likeBtn.classList.add('liked');
      const countSpan = likeBtn.querySelector('.like-count');
      countSpan.textContent = parseInt(countSpan.textContent) + 1;
      
      const saved = JSON.parse(localStorage.getItem('guestWishes') || '[]');
      const target = saved.find(w => w.ts === data.ts);
      if (target) {
        target.likes = (target.likes || 0) + 1;
        localStorage.setItem('guestWishes', JSON.stringify(saved));
      }

      // DB Sync
      if (GOOGLE_SHEETS_URL) {
        const formData = new URLSearchParams();
        formData.append('type', 'like');
        formData.append('ts', data.ts);
        fetch(GOOGLE_SHEETS_URL, { method: 'POST', body: formData, mode: 'no-cors' }).catch(e=>e);
      }
    });
  }

  if (wishForm) {
    wishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name     = document.getElementById('wish-name').value.trim();
      const relation = document.getElementById('wish-relation').value;
      const wish     = document.getElementById('wish-text').value.trim();
      if (!name || !wish) return;

      const data = { name, relation, wish, ts: new Date().toISOString(), likes: 0 };
      renderWish(data, true);

      // Save Local
      const saved = JSON.parse(localStorage.getItem('guestWishes') || '[]');
      saved.unshift(data);
      localStorage.setItem('guestWishes', JSON.stringify(saved.slice(0, 50)));

      // DB Sync
      const actionUrl = wishForm.getAttribute('action');
      if (GOOGLE_SHEETS_URL) {
        const formData = new URLSearchParams();
        formData.append('type', 'wish');
        formData.append('name', name);
        formData.append('relation', relation);
        formData.append('wish', wish);
        formData.append('ts', data.ts);
        fetch(GOOGLE_SHEETS_URL, { method: 'POST', body: formData, mode: 'no-cors' }).catch(e=>e);
      } else if (actionUrl && !actionUrl.includes('YOUR_FORM_ID')) {
        try { fetch(actionUrl, { method: 'POST', body: new FormData(wishForm), headers: {'Accept': 'application/json'} }); } catch(e){}
      }

      wishForm.reset();
    });
  }

  loadWishes();

  function getTimeAgo(date) {
    const diff = (Date.now() - date.getTime()) / 1000;
    if (diff < 60)   return 'Just now';
    if (diff < 3600) return Math.floor(diff / 60) + ' min ago';
    if (diff < 86400) return Math.floor(diff / 3600) + ' hours ago';
    return Math.floor(diff / 86400) + ' days ago';
  }

  function escHtml(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  /* ══════════════════════════════════
     COPY TO CLIPBOARD
  ══════════════════════════════════ */
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.copy;
      navigator.clipboard.writeText(text).then(() => {
        const orig = btn.innerHTML;
        btn.innerHTML = '✓ Copied!';
        btn.style.background = 'var(--accent)';
        btn.style.color = 'var(--accent-text)';
        setTimeout(() => {
          btn.innerHTML = orig;
          btn.style.background = '';
          btn.style.color = '';
        }, 2000);
      });
    });
  });

  /* ══════════════════════════════════
     CONFETTI
  ══════════════════════════════════ */
  function triggerConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width  = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    const confettiColors = ['#c8a96e','#e4cfa0','#fff','rgba(200,169,110,0.6)','#f5e6c8'];
    const pieces = [];
    for (let i = 0; i < 80; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        size: Math.random() * 8 + 4,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        speed: Math.random() * 2 + 1,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.15,
        drift: (Math.random() - 0.5) * 1.5,
        opacity: Math.random() * 0.7 + 0.3,
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
      });
    }

    let frame;
    function drawConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach(p => {
        p.y     += p.speed;
        p.x     += p.drift;
        p.angle += p.spin;
        if (p.y < canvas.height + 20) alive = true;
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle   = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
      if (alive) frame = requestAnimationFrame(drawConfetti);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    cancelAnimationFrame(frame);
    drawConfetti();
    setTimeout(() => { cancelAnimationFrame(frame); ctx.clearRect(0, 0, canvas.width, canvas.height); }, 6000);
  }

  // Shake keyframe (add inline)
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%,100%{transform:translateX(0)}
      20%{transform:translateX(-8px)} 40%{transform:translateX(8px)}
      60%{transform:translateX(-5px)} 80%{transform:translateX(5px)}
    }
    .shake { animation: shake 0.4s ease; border-color: #e25c5c !important; }
  `;
  document.head.appendChild(shakeStyle);

  /* ══════════════════════════════════
     RESIZE HANDLER
  ══════════════════════════════════ */
  window.addEventListener('resize', () => {
    const canvas = document.getElementById('confetti-canvas');
    if (canvas) {
      canvas.width  = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    }
  });

})();
