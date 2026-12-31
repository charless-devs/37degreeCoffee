/* ============================================================
   37 DEGREE COFFEE — navigation, subtle animations & interactions
   ============================================================ */

(function(){
  'use strict';

  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  const REDUCED  = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_PTR = window.matchMedia('(pointer: fine)').matches;

  /* ---------------------------------------------------------
     Icons (Lucide)
  --------------------------------------------------------- */
  function icons(){ if (window.lucide){ try { lucide.createIcons(); } catch(e){} } }

  /* ---------------------------------------------------------
     Navigation — sticky shadow + mobile menu
  --------------------------------------------------------- */
  function initNav(){
    const nav = $('#nav');
    const burger = $('#navBurger');
    const menu = $('#mobileMenu');

    const onScroll = () => {
      if (!nav) return;
      nav.classList.toggle('scrolled', window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    burger?.addEventListener('click', () => {
      menu?.classList.toggle('open');
      burger.setAttribute('aria-expanded', menu?.classList.contains('open') ? 'true' : 'false');
    });
    $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => menu?.classList.remove('open')));

    /* active link highlight */
    const path = location.pathname.split('/').pop() || 'index.html';
    $$('.nav-links a, .mobile-menu a').forEach(a => {
      const href = a.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
    });
  }

  /* ---------------------------------------------------------
     Reveal on scroll — subtle fade + rise
  --------------------------------------------------------- */
  function initReveals(){
    const els = $$('.reveal:not(.in)');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)){
      els.forEach(el => el.classList.add('in'));
      return;
    }
    if (!window.__revealObserver){
      window.__revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting){
            entry.target.classList.add('in');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    }
    els.forEach(el => {
      /* stagger siblings that reveal together (grids, rows) */
      const parent = el.parentElement;
      if (parent && !REDUCED){
        const sibs = Array.prototype.filter.call(parent.children,
          c => c.classList && c.classList.contains('reveal'));
        const idx = sibs.indexOf(el);
        if (idx > 0 && idx < 7){
          el.style.transitionDelay = (idx * 80) + 'ms';
          const clearDelay = e => {
            if (e.target !== el || e.propertyName !== 'transform') return;
            el.style.transitionDelay = '';
            el.removeEventListener('transitionend', clearDelay);
          };
          el.addEventListener('transitionend', clearDelay);
        }
      }
      window.__revealObserver.observe(el);
    });
  }
  window.initReveals = initReveals;

  /* ---------------------------------------------------------
     Count-up stats
  --------------------------------------------------------- */
  function initCounters(){
    const els = $$('[data-count]');
    if (!els.length || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        o.unobserve(el);
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const dur = 1200; const start = performance.now();
        function step(now){
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          const v = target * eased;
          el.textContent = (target % 1 ? v.toFixed(1) : Math.round(v)) + suffix;
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    els.forEach(el => obs.observe(el));
  }

  /* ---------------------------------------------------------
     Search overlay
  --------------------------------------------------------- */
  function initSearch(){
    const overlay = $('#searchOverlay');
    if (!overlay) return;
    const input = $('#searchInput');
    const results = $('#searchResults');

    function open(){
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      setTimeout(() => input?.focus(), 250);
      render('');
    }
    function close(){
      overlay.classList.remove('open');
      if (!document.querySelector('.modal.open, .cart-drawer.open')) document.body.style.overflow = '';
    }
    function render(q){
      const query = q.trim().toLowerCase();
      const list = query
        ? PRODUCTS.filter(p => p.name.toLowerCase().includes(query) ||
                              p.category.toLowerCase().includes(query) ||
                              p.short.toLowerCase().includes(query))
        : PRODUCTS.slice(0, 6);
      results.innerHTML = list.length
        ? list.map(p => `
          <button class="so-item" data-search-id="${p.id}">
            <span class="thumb">${thumbHTML(p)}</span>
            <span>
              <h4>${p.name}</h4>
              <span>${p.category} &middot; ${priceText(p)}</span>
            </span>
          </button>`).join('')
        : `<div class="so-empty">Nothing found for &ldquo;${q}&rdquo; &mdash; try &ldquo;matcha&rdquo;, &ldquo;latte&rdquo; or &ldquo;berry&rdquo;.</div>`;
    }

    $('#searchOpen')?.addEventListener('click', open);
    $('#searchClose')?.addEventListener('click', close);
    input?.addEventListener('input', () => render(input.value));
    results?.addEventListener('click', e => {
      const item = e.target.closest('[data-search-id]');
      if (!item) return;
      close();
      setTimeout(() => openProduct(item.dataset.searchId), 240);
    });
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){ e.preventDefault(); open(); }
      if (e.key === 'Escape' && overlay.classList.contains('open')) close();
    });
  }

  /* ---------------------------------------------------------
     Gallery lightbox
  --------------------------------------------------------- */
  function initLightbox(){
    const lb = $('#lightbox');
    if (!lb) return;
    const img = $('#lbImg'), cap = $('#lbCaption');
    let list = [], idx = 0;

    function show(i){
      if (!list.length) return;
      idx = (i + list.length) % list.length;
      const fig = list[idx];
      const source = fig.querySelector('img');
      img.src = source?.src || '';
      img.alt = source?.alt || '';
      cap.textContent = fig.dataset.cap || source?.alt || '';
    }
    function open(figs, i){ list = figs; show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close(){ lb.classList.remove('open'); document.body.style.overflow = ''; }

    $$('.g-item').forEach((g, i, arr) => g.addEventListener('click', () => open(arr, i)));
    $('#lbClose')?.addEventListener('click', close);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    $('#lbPrev')?.addEventListener('click', () => show(idx - 1));
    $('#lbNext')?.addEventListener('click', () => show(idx + 1));
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* ---------------------------------------------------------
     Reviews slider
  --------------------------------------------------------- */
  function initReviews(){
    const track = $('#reviewsTrack');
    if (!track) return;
    const step = () => Math.min(404, track.clientWidth * .9);
    $('#rvPrev')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    $('#rvNext')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  }

  /* ---------------------------------------------------------
     FAQ accordion
  --------------------------------------------------------- */
  function initFaq(){
    $$('.faq-q').forEach(q => {
      q.addEventListener('click', () => {
        const item = q.closest('.faq-item');
        const isOpen = item.classList.contains('open');
        $$('.faq-item').forEach(i => {
          i.classList.remove('open');
          const a = i.querySelector('.faq-a');
          if (a) a.style.maxHeight = null;
        });
        if (!isOpen){
          item.classList.add('open');
          const a = item.querySelector('.faq-a');
          if (a) a.style.maxHeight = a.scrollHeight + 'px';
        }
      });
    });
  }

  /* ---------------------------------------------------------
     Forms (contact / newsletter) — demo handlers
  --------------------------------------------------------- */
  function initForms(){
    $('#contactForm')?.addEventListener('submit', e => {
      e.preventDefault();
      toast('<b>Message sent</b> — we reply within one ritual (24h)');
      e.target.reset();
    });
    $$('.newsletter').forEach(f => f.addEventListener('submit', e => {
      e.preventDefault();
      toast('Subscribed — <b>welcome to 37&deg;</b>');
      f.reset();
    }));
  }

  /* ---------------------------------------------------------
     Scroll progress bar
  --------------------------------------------------------- */
  function initScrollProgress(){
    const nav = $('#nav');
    if (!nav) return;
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    nav.appendChild(bar);

    let ticking = false;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    };
    const onScroll = () => { if (!ticking){ ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }

  /* ---------------------------------------------------------
     Hero parallax — image drifts gently as you scroll
  --------------------------------------------------------- */
  function initHeroParallax(){
    if (REDUCED) return;
    const imgs = $$('.hero-cup img');
    if (!imgs.length) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = Math.max(-26, Math.min(26, window.scrollY * 0.07));
      const t = 'translateY(' + y.toFixed(1) + 'px)';
      imgs.forEach(im => { im.style.transform = t; });
    };
    window.addEventListener('scroll', () => {
      if (!ticking){ ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------------------------------------------------------
     Falling ice — hero drops (home only)
  --------------------------------------------------------- */
  function initHeroIce(){
    const host = $('#heroIce');
    const hero = $('.hero');
    if (!host || !hero || REDUCED) return;

    const rnd = (a, b) => a + Math.random() * (b - a);

    /* the drop travels exactly the height of the hero */
    const measure = () => host.style.setProperty('--fall', host.offsetHeight + 'px');

    function build(){
      const narrow = window.innerWidth < 720;
      const count  = narrow ? 9 : 16;
      let html = '';
      for (let i = 0; i < count; i++){
        const size  = rnd(narrow ? 15 : 19, narrow ? 28 : 42).toFixed(0);
        const vars  = '--x:'   + rnd(2, 96).toFixed(1)   + '%;'   +
                      '--s:'   + size                     + 'px;'  +
                      '--dur:' + rnd(3.6, 6).toFixed(2)  + 's;'   +
                      '--delay:' + (-rnd(0, 6)).toFixed(2) + 's;' +
                      '--spin:' + rnd(180, 540).toFixed(0) + 'deg;' +
                      '--drift:' + rnd(-46, 46).toFixed(0) + 'px;';
        html += '<span class="ice-drop" style="' + vars + '"><i class="ice-cube"></i></span>';
        html += '<i class="ice-splash" style="' + vars + '"></i>';
      }
      host.innerHTML = html;
      measure();
    }

    build();

    /* keep the fall distance in sync if the hero grows (fonts, images) */
    if ('ResizeObserver' in window){
      new ResizeObserver(measure).observe(hero);
    } else {
      let t;
      window.addEventListener('resize', () => {
        clearTimeout(t);
        t = setTimeout(measure, 150);
      }, { passive: true });
    }
    window.addEventListener('load', measure);
  }

  /* ---------------------------------------------------------
     Pointer tilt — cards and hero frame lean toward the cursor
  --------------------------------------------------------- */
  function initTilt(){
    if (REDUCED || !FINE_PTR) return;

    function apply(el, e, max, rest){
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = rest +
        ' rotateX(' + (-py * max).toFixed(2) + 'deg)' +
        ' rotateY(' + (px * max).toFixed(2) + 'deg)';
    }
    function clear(el){
      if (!el) return;
      el.classList.remove('tilt');
      el.style.transform = '';
    }

    /* product cards are re-rendered on filter/search → delegate */
    let tilted = null;
    document.addEventListener('pointermove', e => {
      const t = e.target;
      const card = t && t.closest ? t.closest('.product-card') : null;
      if (card === tilted){
        if (card) apply(card, e, 5.5, 'translateY(-5px)');
        return;
      }
      clear(tilted);
      tilted = card;
      if (card){
        card.classList.add('tilt');
        apply(card, e, 5.5, 'translateY(-5px)');
      }
    }, { passive: true });
    document.addEventListener('pointerout', e => {
      if (!e.relatedTarget && tilted){ clear(tilted); tilted = null; }
    });

    /* hero frame */
    const hero = $('.hero-frame');
    if (hero){
      hero.addEventListener('pointerenter', e => { hero.classList.add('tilt'); apply(hero, e, 6, ''); });
      hero.addEventListener('pointermove', e => apply(hero, e, 6, ''));
      hero.addEventListener('pointerleave', () => clear(hero));
    }
  }

  /* ---------------------------------------------------------
     Magnetic buttons — subtle pull toward the cursor
  --------------------------------------------------------- */
  function initMagnetic(){
    if (REDUCED || !FINE_PTR) return;
    $$('.btn').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        const x = Math.max(-6, Math.min(6, (e.clientX - r.left - r.width / 2) * 0.25));
        const y = Math.max(-6, Math.min(6, (e.clientY - r.top - r.height / 2) * 0.35));
        btn.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------------------------------------------------------
     Fly-to-cart — the photo arcs into the bag on "Add"
  --------------------------------------------------------- */
  function initFlyToCart(){
    if (REDUCED || !document.body.animate) return;

    /* capture phase: read the image rect before other handlers close modals */
    document.addEventListener('click', e => {
      const t = e.target;
      if (!t || !t.closest) return;
      let source = null;
      const addBtn = t.closest('[data-add]');
      if (addBtn){
        addBtn.classList.add('pop');
        setTimeout(() => addBtn.classList.remove('pop'), 450);
        const card = addBtn.closest('.product-card');
        source = card ? card.querySelector('.card-media img') : null;
      } else if (t.closest('[data-pd-add]')){
        source = document.querySelector('#productModal .pd-media img');
      }
      if (!source || !source.src) return;

      const s = source.getBoundingClientRect();
      if (!s.width || !s.height) return;
      const cart = document.getElementById('cartOpen');
      if (!cart) return;

      /* if the photo sits (partly) outside the viewport,
         float from the nearest visible edge so it's always seen */
      const vw = window.innerWidth, vh = window.innerHeight;
      const startX = Math.min(Math.max(s.left, 12), Math.max(12, vw - s.width - 12));
      const startY = Math.min(Math.max(s.top, 76), Math.max(76, vh - s.height - 28));
      const d = cart.getBoundingClientRect();

      const clone = source.cloneNode(false);
      clone.className = 'fly-clone';
      clone.style.left = startX + 'px';
      clone.style.top = startY + 'px';
      clone.style.width = s.width + 'px';
      clone.style.height = s.height + 'px';
      document.body.appendChild(clone);

      const dx = (d.left + d.width / 2) - (startX + s.width / 2);
      const dy = (d.top + d.height / 2) - (startY + s.height / 2);

      /* weightless float: drift up first, then sail gently into the bag */
      const anim = clone.animate([
        { transform: 'translate(0,0) scale(1) rotate(0deg)',
          opacity: 1, borderRadius: '14px',
          easing: 'cubic-bezier(.3,.7,.35,1)' },
        { transform: 'translate(' + (dx * .12).toFixed(1) + 'px,-54px) scale(1.07) rotate(-5deg)',
          opacity: 1, offset: .28, borderRadius: '14px',
          easing: 'cubic-bezier(.55,.05,.45,.95)' },
        { transform: 'translate(' + (dx * .6).toFixed(1) + 'px,' + (dy * .55 - 44).toFixed(1) + 'px) scale(.58) rotate(7deg)',
          opacity: .95, offset: .7, borderRadius: '14px',
          easing: 'cubic-bezier(.4,0,.65,1)' },
        { transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(.12) rotate(-6deg)',
          opacity: 0, borderRadius: '50%' }
      ], { duration: 950, fill: 'forwards' });

      let landed = false;
      const land = () => {
        if (landed || !clone.isConnected) return;
        landed = true;
        clone.remove();
        /* the bag reacts when the drink arrives */
        cart.classList.add('landed');
        setTimeout(() => cart.classList.remove('landed'), 560);
        document.querySelectorAll('.cart-count').forEach(el => {
          el.classList.add('bump');
          setTimeout(() => el.classList.remove('bump'), 380);
        });
      };
      anim.onfinish = land;
      setTimeout(land, 1600);
    }, true);
  }

  /* ---------------------------------------------------------
     Reviews — drag to scroll
  --------------------------------------------------------- */
  function initDragScroll(){
    const track = $('#reviewsTrack');
    if (!track || !FINE_PTR) return;
    let dragging = false, startX = 0, startLeft = 0;

    track.addEventListener('pointerdown', e => {
      dragging = true;
      startX = e.clientX;
      startLeft = track.scrollLeft;
      track.classList.add('dragging');
      if (track.setPointerCapture) { try { track.setPointerCapture(e.pointerId); } catch(err){} }
    });
    track.addEventListener('pointermove', e => {
      if (!dragging) return;
      track.scrollLeft = startLeft - (e.clientX - startX);
    });
    const stop = () => { dragging = false; track.classList.remove('dragging'); };
    track.addEventListener('pointerup', stop);
    track.addEventListener('pointercancel', stop);
  }

  /* ---------------------------------------------------------
     Motion film — scroll-driven cinematic player
     Scroll runs the film; play auto-advances it; the bar scrubs;
     chapters, keyboard and fullscreen behave like a real player.
  --------------------------------------------------------- */
  function initFilm(){
    const track  = $('#filmTrack');
    const sticky = $('#filmSticky');
    const screen = $('#filmScreen');
    if (!track || !sticky || !screen) return;

    const scenes   = $$('.film-scene', screen);
    const chapters = $$('#filmChapters button');
    if (!scenes.length) return;

    const N = scenes.length;
    const DURATION = 30; /* seconds shown on the timecode */
    const LABELS = [
      '01 \u00b7 The First Pour',
      '02 \u00b7 Made to Order',
      '03 \u00b7 Real Ingredients',
      '04 \u00b7 The Daily Ritual',
      '05 \u00b7 Made Better'
    ];

    const playBtn = $('#filmPlay');
    const bar     = $('#filmBar');
    const fill    = $('#filmFill');
    const thumb   = $('#filmThumb');
    const tc      = $('#filmTc');
    const label   = $('#filmLabel');
    const fsBtn   = $('#filmFs');

    let trackTop = 0, range = 1;
    let p = 0, playP = 0;
    let playing = false, ended = false, scrubbing = false;
    let visible = false, rafId = 0, lastT = 0;
    let idleTimer = 0, activeIdx = -1;
    let mx = 0, my = 0, tmx = 0, tmy = 0;

    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
    const easeOut = t => 1 - Math.pow(1 - t, 3);
    const fmt = s => '00:' + String(clamp(Math.round(s), 0, DURATION)).padStart(2, '0');

    function measure(){
      const r = track.getBoundingClientRect();
      trackTop = r.top + window.scrollY;
      range = Math.max(1, track.offsetHeight - sticky.offsetHeight);
    }

    /* instant jump — temporarily overrides the stylesheet's smooth scroll */
    function jumpTo(y){
      const html = document.documentElement;
      const prev = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, y);
      requestAnimationFrame(() => { html.style.scrollBehavior = prev; });
    }
    /* eased seek — our own tween, so nothing can silently cancel it */
    let glideId = 0;
    function cancelGlide(){ if (glideId){ cancelAnimationFrame(glideId); glideId = 0; } }
    function glideTo(y){
      cancelGlide();
      const from = window.scrollY;
      const dist = y - from;
      if (Math.abs(dist) < 2) return;
      const dur = Math.min(950, 420 + Math.abs(dist) * 0.12);
      const start = performance.now();
      const step = now => {
        const t = Math.min(1, (now - start) / dur);
        jumpTo(from + dist * (1 - Math.pow(1 - t, 3)));
        if (t < 1 && !playing && !scrubbing) glideId = requestAnimationFrame(step);
        else glideId = 0;
      };
      glideId = requestAnimationFrame(step);
    }

    /* ---------- per-scene element choreography ---------- */
    function updateScene(sc, local){
      const els = sc.__els || (sc.__els = $$('[data-anim]', sc));
      for (let i = 0; i < els.length; i++){
        const el = els[i];
        const type  = el.dataset.anim;
        const delay = parseFloat(el.dataset.delay) || 0;
        const depth = parseFloat(el.dataset.depth) || 0.5;
        const e = easeOut(clamp((local - delay) / 0.3, 0, 1));
        let t, o;

        if (type === 'drift'){
          /* continuous depth drift + pointer parallax */
          const dy = (0.5 - local) * depth * 240;
          t = 'translate3d(' + (mx * depth * 26).toFixed(1) + 'px,' +
              (dy + my * depth * 26).toFixed(1) + 'px,0)';
          o = 1;
        } else if (type === 'zoom'){
          t = 'translate3d(' + (mx * depth * 18).toFixed(1) + 'px,' +
              (my * depth * 18).toFixed(1) + 'px,0) scale(' + (0.85 + 0.15 * e).toFixed(3) + ')';
          o = e;
        } else {
          const off = (1 - e);
          if (type === 'left')       t = 'translate3d(' + (off * -70).toFixed(1) + 'px,0,0)';
          else if (type === 'right') t = 'translate3d(' + (off * 70).toFixed(1) + 'px,0,0)';
          else if (type === 'small') t = 'translate3d(0,' + (off * 26).toFixed(1) + 'px,0)';
          else                       t = 'translate3d(0,' + (off * 56).toFixed(1) + 'px,0)';
          o = e;
        }
        el.style.transform = t;
        if (el.__o !== o){ el.style.opacity = o; el.__o = o; }
      }
    }

    /* ---------- master frame ---------- */
    function render(){
      p = clamp((window.scrollY - trackTop) / range, 0, 1);
      if (!playing && !scrubbing) playP = p;

      if (!REDUCED){ mx += (tmx - mx) * 0.075; my += (tmy - my) * 0.075; }

      let live = 0, bestOp = -1;

      for (let i = 0; i < N; i++){
        const sc = scenes[i];
        const local = (p * N) - i;
        let op = 0;
        if (local >= -0.02 && local <= 1.2){
          op = Math.min(clamp(local / 0.16, 0, 1), clamp((1.16 - local) / 0.16, 0, 1));
        }
        if (op <= 0.002){
          if (sc.__vis){ sc.style.opacity = 0; sc.classList.remove('is-live'); sc.__vis = false; }
          continue;
        }
        sc.__vis = true;
        sc.style.opacity = op.toFixed(3);
        sc.classList.toggle('is-live', op > 0.55);
        const push = REDUCED ? 1 : 1 + clamp(local, 0, 1.16) * 0.05;
        sc.style.transform = 'scale(' + push.toFixed(4) + ')';
        updateScene(sc, local);
        if (op > bestOp){ bestOp = op; live = i; }
      }

      /* player chrome */
      fill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      thumb.style.left = (p * 100).toFixed(2) + '%';
      tc.textContent = fmt(p * DURATION) + ' / ' + fmt(DURATION);
      bar.setAttribute('aria-valuenow', Math.round(p * 100));

      if (live !== activeIdx){
        activeIdx = live;
        label.textContent = LABELS[live] || LABELS[0];
        for (let i = 0; i < chapters.length; i++) chapters[i].classList.toggle('on', i === live);
      }
    }

    /* ---------- playback loop ---------- */
    function tick(now){
      rafId = requestAnimationFrame(tick);
      if (playing && !scrubbing){
        const dt = Math.min(0.06, (now - lastT) / 1000);
        playP += dt / DURATION;
        if (playP >= 1){
          playP = 1;
          setPlaying(false);
          ended = true;
          screen.classList.add('ended');
        }
        jumpTo(trackTop + playP * range);
      }
      lastT = now;
      render();
    }
    function startLoop(){ if (!rafId){ lastT = performance.now(); rafId = requestAnimationFrame(tick); } }
    function stopLoop(){ if (rafId){ cancelAnimationFrame(rafId); rafId = 0; } }

    /* ---------- play / pause ---------- */
    function wake(){
      screen.classList.remove('idle');
      clearTimeout(idleTimer);
      if (playing && !REDUCED) idleTimer = setTimeout(() => screen.classList.add('idle'), 2600);
    }
    function setPlaying(v){
      playing = v;
      screen.classList.toggle('playing', v);
      playBtn.setAttribute('aria-pressed', v ? 'true' : 'false');
      playBtn.setAttribute('aria-label', v ? 'Pause film' : 'Play film');
      if (v){
        cancelGlide();
        ended = false;
        screen.classList.remove('ended');
        if (playP >= 0.999){ playP = 0; jumpTo(trackTop); }   /* replay from the top */
        startLoop();
        wake();
      } else {
        clearTimeout(idleTimer);
        screen.classList.remove('idle');
      }
    }
    function togglePlay(){
      if (ended){ ended = false; screen.classList.remove('ended'); }
      setPlaying(!playing);
    }

    playBtn.addEventListener('click', togglePlay);

    /* click the picture itself to play / pause */
    screen.addEventListener('click', e => {
      if (e.target.closest('button, a, .film-bar, .film-chapters, input')) return;
      togglePlay();
    });

    /* manual scrolling takes over from autoplay (taps on the controls don't count) */
    const pauseOnManual = e => {
      cancelGlide();
      if (!playing) return;
      const t = e && e.target;
      if (t && t.closest && t.closest('button, a, .film-bar, .film-chapters')) return;
      setPlaying(false);
    };
    window.addEventListener('wheel', pauseOnManual, { passive: true });
    window.addEventListener('touchstart', pauseOnManual, { passive: true });

    /* ---------- scrub bar ---------- */
    function barValue(clientX){
      const r = bar.getBoundingClientRect();
      return clamp((clientX - r.left) / Math.max(1, r.width), 0, 1);
    }
    function scrubTo(v){
      playP = v;
      jumpTo(trackTop + v * range);
      wake();
    }
    bar.addEventListener('pointerdown', e => {
      e.preventDefault();
      e.stopPropagation();
      cancelGlide();
      scrubbing = true;
      screen.classList.add('scrubbing');
      try { bar.setPointerCapture(e.pointerId); } catch(err){}
      scrubTo(barValue(e.clientX));
    });
    bar.addEventListener('pointermove', e => {
      if (scrubbing) scrubTo(barValue(e.clientX));
      else wake();
    });
    const endScrub = () => { scrubbing = false; screen.classList.remove('scrubbing'); };
    bar.addEventListener('pointerup', endScrub);
    bar.addEventListener('pointercancel', endScrub);
    bar.addEventListener('keydown', e => {
      let v = null;
      if (e.key === 'ArrowRight')      v = playP + 0.05;
      else if (e.key === 'ArrowLeft')  v = playP - 0.05;
      else if (e.key === 'Home')       v = 0;
      else if (e.key === 'End')        v = 1;
      if (v !== null){ e.preventDefault(); e.stopPropagation(); scrubTo(clamp(v, 0, 1)); }
    });

    /* ---------- chapters ---------- */
    function seekChapter(i){
      /* land mid-scene (local≈0.65) so every staggered element has settled */
      const target = (clamp(i, 0, N - 1) + 0.65) / N;
      ended = false;
      screen.classList.remove('ended');
      playP = target;
      glideTo(trackTop + target * range);
      wake();
    }
    chapters.forEach(btn => btn.addEventListener('click', () => {
      seekChapter(parseInt(btn.dataset.ch, 10) || 0);
    }));

    /* ---------- keyboard ---------- */
    document.addEventListener('keydown', e => {
      if (!visible) return;
      const t = e.target;
      const tag = t && t.tagName ? t.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      /* controls outside the film keep their native key behaviour */
      const outside = t && (tag === 'button' || tag === 'a') && !screen.contains(t);
      if (outside) return;

      if (e.code === 'Space' || e.key === ' '){
        e.preventDefault();   /* stops a focused film button from double-firing */
        togglePlay();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft'){
        e.preventDefault();
        seekChapter(activeIdx + (e.key === 'ArrowRight' ? 1 : -1));
      }
    });

    /* ---------- pointer parallax + control wake ---------- */
    screen.addEventListener('pointermove', e => {
      if (FINE_PTR && !REDUCED){
        const r = screen.getBoundingClientRect();
        tmx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
        tmy = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      }
      wake();
    }, { passive: true });
    screen.addEventListener('pointerleave', () => { tmx = 0; tmy = 0; });

    /* ---------- fullscreen ---------- */
    if (fsBtn){
      fsBtn.addEventListener('click', () => {
        try {
          if (document.fullscreenElement || document.webkitFullscreenElement){
            (document.exitFullscreen || document.webkitExitFullscreen).call(document);
          } else if (screen.requestFullscreen){
            screen.requestFullscreen();
          } else if (screen.webkitRequestFullscreen){
            screen.webkitRequestFullscreen();
          }
        } catch(err){}
      });
      const fsChange = () => {
        const on = document.fullscreenElement === screen || document.webkitFullscreenElement === screen;
        screen.classList.toggle('is-fs', on);
        setTimeout(() => { measure(); render(); }, 80);
      };
      document.addEventListener('fullscreenchange', fsChange);
      document.addEventListener('webkitfullscreenchange', fsChange);
    }

    /* ---------- visibility: run the loop only while on screen ---------- */
    if ('IntersectionObserver' in window){
      const io = new IntersectionObserver(entries => {
        visible = !!(entries[0] && entries[0].isIntersecting);
        if (visible){ measure(); startLoop(); render(); }
        else {
          if (playing) setPlaying(false);
          stopLoop();
        }
      }, { threshold: 0 });
      io.observe(track);
    } else {
      visible = true;
    }

    /* ---------- re-measure when layout shifts ---------- */
    let resizeTick = false;
    window.addEventListener('resize', () => {
      if (resizeTick) return;
      resizeTick = true;
      requestAnimationFrame(() => { resizeTick = false; measure(); render(); });
    });
    window.addEventListener('load', () => { measure(); render(); });
    if (document.fonts && document.fonts.ready){
      document.fonts.ready.then(() => { measure(); render(); }).catch(() => {});
    }
    $$('.film-scene img', screen).forEach(img => {
      img.addEventListener('load', () => { measure(); render(); }, { once: true });
    });

    measure();
    render();
  }

  /* ---------------------------------------------------------
     Boot
  --------------------------------------------------------- */
  function boot(){
    icons();
    initNav();
    initSearch();
    initLightbox();
    initReviews();
    initDragScroll();
    initFaq();
    initForms();
    initScrollProgress();
    initHeroParallax();
    initHeroIce();
    initTilt();
    initMagnetic();
    initFlyToCart();
    initFilm();

    /* catalog lives in products.js, cart in cart.js */
    initCatalog();
    initFeatured();
    initSizeLegend();
    bindProductModal();
    bindCatalogClicks();
    Cart.bind();
    Cart.render();

    initReveals();
    initCounters();
    icons();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
