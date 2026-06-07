'use strict';

gsap.registerPlugin(ScrollTrigger, TextPlugin);

const qs  = (s, ctx = document) => ctx.querySelector(s);
const qsa = (s, ctx = document) => [...ctx.querySelectorAll(s)];

/* ══════════════════════════════════════════
   PROJECT DATA (for modal)
══════════════════════════════════════════ */
const PROJECT_DATA = {
  holvec: {
    name: 'Holvec Architects', location: 'Copenhagen, Denmark', year: '2025',
    category: 'Identity System', bg: '#1C1C1E', text: '#fff', label: 'H',
    desc: 'Complete brand identity for one of Copenhagen\'s most respected emerging architecture practices. The challenge: communicate precision and warmth simultaneously — qualities that rarely coexist in architectural branding. We built a system anchored in negative space, with a custom wordmark that balances geometric rigour with human proportion.',
    deliverables: ['Positioning', 'Logo System', 'Typography', 'Color System', 'Stationery', 'Signage Guidelines', 'Digital Templates', 'Brand Guidelines'],
    duration: '16 weeks'
  },
  brauer: {
    name: 'Brauer Kaffee', location: 'Berlin, Germany', year: '2025',
    category: 'Brand & Packaging', bg: '#6B4226', text: '#F5DEB3', label: 'Bk',
    desc: 'Matthias Brauer had been roasting exceptional coffee in Prenzlauer Berg for three years before he called us. The product was extraordinary. The packaging was not. We developed an identity rooted in craft and specificity — each origin gets its own visual language within a unified system.',
    deliverables: ['Brand Strategy', 'Logo System', 'Packaging Design', 'Print Production', 'Brand Guidelines'],
    duration: '12 weeks'
  },
  meridian: {
    name: 'Meridian Private', location: 'Geneva, Switzerland', year: '2024',
    category: 'Strategy & Identity', bg: '#1B2A4A', text: '#D4AF7A', label: 'Mrd',
    desc: 'Positioning and complete identity for a Geneva-based wealth management firm repositioning after a leadership change. The old brand spoke to a generation of clients who were retiring. The new brand needed to speak to the generation taking over their wealth. Subtle, significant work.',
    deliverables: ['Brand Audit', 'Repositioning Strategy', 'Naming', 'Verbal Identity', 'Logo System', 'Color & Typography', 'Stationery', 'Digital Presence'],
    duration: '20 weeks'
  },
  altera: {
    name: 'Altera Climate', location: 'Munich, Germany', year: '2024',
    category: 'Full Rebrand', bg: '#C84B31', text: '#F5F0E8', label: 'Alt',
    desc: 'Altera had good technology and a forgettable brand. The climate tech space is crowded with brands competing on urgency. We helped Altera compete on credibility instead — a rarer and more defensible position in a sector where everyone sounds alarmed.',
    deliverables: ['Brand Strategy', 'Naming Refinement', 'Visual Identity', 'Motion System', 'Website Design', 'Pitch Deck Templates', 'Social Guidelines'],
    duration: '18 weeks'
  },
  stille: {
    name: 'Stille Retreat', location: 'Ålesund, Norway', year: '2023',
    category: 'Brand & Wayfinding', bg: '#8B9E8B', text: '#F5F0E8', label: 'St',
    desc: 'Brand identity and wayfinding system for a new Nordic spa retreat built into the mountainside above Ålesund. The brief was simple: look like the landscape. The execution was anything but. We spent two weeks on site before sketching a single mark.',
    deliverables: ['Brand Strategy', 'Logo System', 'Environmental Design', 'Wayfinding System', 'Print Collateral', 'Digital Guidelines'],
    duration: '14 weeks'
  },
  okra: {
    name: 'Studio Okra', location: 'London, UK', year: '2024',
    category: 'Campaign Identity', bg: '#4A5340', text: '#E8DFD0', label: 'Okr',
    desc: 'Campaign identity for a London ceramicist launching her first major solo exhibition. Three-month engagement covering poster system, invite design, press materials, and a small-run catalogue. Work that disappears after the show closes — done with the same care as everything else.',
    deliverables: ['Campaign Strategy', 'Visual Identity', 'Poster System', 'Catalogue Design', 'Press Materials', 'Social Assets'],
    duration: '8 weeks'
  },
  parallax: {
    name: 'Parallax Architecture', location: 'Vienna, Austria', year: '2023',
    category: 'Digital & Identity', bg: '#2C2C3E', text: '#A78BFA', label: 'Prx',
    desc: 'Digital presence and supporting identity for a Vienna-based architecture studio with a strong existing mark but no coherent digital expression. We built their website and extended the identity into a digital-first design language.',
    deliverables: ['Digital Strategy', 'Website Design', 'UI System', 'Digital Brand Guidelines', 'Motion'],
    duration: '14 weeks'
  },
  erde: {
    name: 'Erde Cosmetics', location: 'Hamburg, Germany', year: '2023',
    category: 'Packaging', bg: '#D4C5B0', text: '#5C4A3A', label: 'Erde',
    desc: 'Packaging redesign for a Hamburg-based natural cosmetics brand launching into retail. Moving from DTC into physical retail requires a completely different visual language — one that works at arm\'s length on a shelf, not just on a screen.',
    deliverables: ['Packaging Strategy', 'Structural Design', 'Visual Identity Extension', 'Print Production', 'Retail Guidelines'],
    duration: '10 weeks'
  },
  bogen: {
    name: 'Bogen Books', location: 'Copenhagen, Denmark', year: '2022',
    category: 'Brand Strategy', bg: '#0D0D0D', text: '#E8DFD0', label: 'Bogen',
    desc: 'Brand strategy and verbal identity for an independent bookshop group with three locations across Copenhagen and one in Berlin. The challenge was building a coherent identity without erasing the distinct character each location had accumulated over years.',
    deliverables: ['Brand Strategy', 'Verbal Identity', 'Naming System', 'Brand Guidelines', 'Print Templates'],
    duration: '12 weeks'
  }
};

/* ══════════════════════════════════════════
   LOADER
══════════════════════════════════════════ */
function initLoader() {
  const loader = qs('.loader');
  const bar    = qs('.loader-bar');
  const pct    = qs('.loader-pct');
  if (!loader) return;

  document.body.classList.add('no-scroll');

  const tl = gsap.timeline({
    onComplete: () => {
      document.body.classList.remove('no-scroll');
      initHeroAnimation();
    }
  });

  tl.to(bar, {
    width: '100%', duration: 1.6, ease: 'power2.inOut',
    onUpdate() { if (pct) pct.textContent = Math.round(this.progress() * 100) + '%'; }
  })
  .to(loader, { yPercent: -100, duration: 0.8, ease: 'power3.inOut', onComplete: () => loader.remove() })
  .from('.topbar', { y: -60, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.2')
  .from('.nav',    { y: -60, opacity: 0, duration: 0.5, ease: 'power3.out' }, '<0.05');
}

/* ══════════════════════════════════════════
   HERO ANIMATION
══════════════════════════════════════════ */
function initHeroAnimation() {
  if (!qs('.hero')) return;
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('.hero-badge-wrap',   { scale: 0.5, opacity: 0, duration: 0.7 })
    .from('.hero-title .word',  { y: 80, opacity: 0, skewY: 4, stagger: 0.1, duration: 0.9 }, '-=0.3')
    .from('.hero-sub',          { y: 30, opacity: 0, duration: 0.7 }, '-=0.4')
    .from('.hero-cta .btn',     { scale: 0.85, opacity: 0, stagger: 0.12, duration: 0.6 }, '-=0.4')
    .from('.hero-trust',        { y: 20, opacity: 0, duration: 0.5 }, '-=0.3')
    .from('.hero-visual',       { x: 60, opacity: 0, duration: 1 }, '-=1.2')
    .from('.hero-card-float',   { scale: 0.7, opacity: 0, stagger: 0.15, duration: 0.6, ease: 'back.out(2)' }, '-=0.5')
    .from('.shape',             { scale: 0, opacity: 0, stagger: 0.1, duration: 1.2, ease: 'power3.out' }, '-=1');

  qsa('.shape').forEach((s, i) => {
    gsap.to(s, { y: i%2===0?-20:20, x: i%2===0?10:-10, rotation: i%2===0?5:-5,
      duration: 4+i, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i*0.5 });
  });
}

/* ══════════════════════════════════════════
   PAGE TRANSITIONS
══════════════════════════════════════════ */
function initPageTransitions() {
  const cover = qs('.page-cover');
  if (!cover) return;

  qsa('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') ||
        href.startsWith('mailto') || href.startsWith('tel') ||
        href.startsWith('wa') || href === 'javascript:void(0)') return;

    link.addEventListener('click', e => {
      e.preventDefault();
      const target = href;
      gsap.to(cover, {
        scaleY: 1, duration: 0.45, ease: 'power2.in',
        onComplete: () => { window.location.href = target; }
      });
    });
  });
}

/* ══════════════════════════════════════════
   SCROLL PROGRESS
══════════════════════════════════════════ */
function initScrollProgress() {
  const bar = qs('.scroll-progress');
  if (!bar) return;
  gsap.to(bar, {
    width: '100%', ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.4 }
  });
}

/* ══════════════════════════════════════════
   CURSOR
══════════════════════════════════════════ */
function initCursor() {
  const ball = qs('.cursor-ball');
  if (!ball || window.innerWidth < 768) return;
  const pos = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  document.addEventListener('mousemove', e => { pos.x = e.clientX; pos.y = e.clientY; });
  gsap.ticker.add(() => {
    cur.x += (pos.x - cur.x) * 0.15;
    cur.y += (pos.y - cur.y) * 0.15;
    gsap.set(ball, { x: cur.x, y: cur.y });
  });
  qsa('a,button,.service-card,.port-card,.work-card,.testi-card,.slider-arrow').forEach(el => {
    el.addEventListener('mouseenter', () => gsap.to(ball, { scale: 3, opacity: 0.6, duration: 0.3 }));
    el.addEventListener('mouseleave', () => gsap.to(ball, { scale: 1, opacity: 1, duration: 0.3 }));
  });
}

/* ══════════════════════════════════════════
   NAV
══════════════════════════════════════════ */
function initNav() {
  const nav    = qs('.nav');
  const burger = qs('.nav-burger');
  const menu   = qs('.mobile-menu');
  if (!nav) return;

  ScrollTrigger.create({
    start: 80,
    onEnter:     () => nav.classList.add('scrolled'),
    onLeaveBack: () => nav.classList.remove('scrolled')
  });

  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = !menu.classList.contains('open');
      menu.classList.toggle('open', open);
      burger.classList.toggle('open', open);
      document.body.classList.toggle('no-scroll', open);
      if (open) {
        gsap.from('.mobile-link', { y: 30, opacity: 0, stagger: 0.07, duration: 0.55, ease: 'power3.out' });
      }
    });
    qsa('.mobile-link').forEach(l => l.addEventListener('click', () => {
      menu.classList.remove('open');
      burger.classList.remove('open');
      document.body.classList.remove('no-scroll');
    }));
  }

  const page = window.location.pathname.split('/').pop() || 'index.html';
  qsa('.nav-link, .mobile-link').forEach(link => {
    if (link.getAttribute('href') === page) link.classList.add('active');
  });
}

/* ══════════════════════════════════════════
   SCROLL REVEALS
══════════════════════════════════════════ */
function initScrollReveals() {
  ScrollTrigger.batch('.fade-up', {
    onEnter: els => gsap.from(els, { y: 55, opacity: 0, stagger: 0.12, duration: 0.85, ease: 'power3.out' }),
    start: 'top 88%'
  });
  ScrollTrigger.batch('.fade-left', {
    onEnter: els => gsap.from(els, { x: -50, opacity: 0, stagger: 0.1, duration: 0.85, ease: 'power3.out' }),
    start: 'top 88%'
  });
  ScrollTrigger.batch('.fade-right', {
    onEnter: els => gsap.from(els, { x: 50, opacity: 0, stagger: 0.1, duration: 0.85, ease: 'power3.out' }),
    start: 'top 88%'
  });
  ScrollTrigger.batch('.scale-in', {
    onEnter: els => gsap.from(els, { scale: 0.88, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'back.out(1.5)' }),
    start: 'top 88%'
  });

  qsa('.section-title').forEach(el => {
    gsap.from(el, { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  qsa('.why-card').forEach((card, i) => {
    gsap.from(card, { y: 40, opacity: 0, duration: 0.7, delay: (i%2)*0.15,
      ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 88%' } });
  });

  const steps = qsa('.process-step');
  if (steps.length) {
    gsap.from(steps, { x: -40, opacity: 0, stagger: 0.18, duration: 0.75, ease: 'power3.out',
      scrollTrigger: { trigger: '.process-grid', start: 'top 80%' } });
  }

  const testis = qsa('.testi-card');
  if (testis.length) {
    gsap.from(testis, { y: 50, opacity: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '.testimonials-grid', start: 'top 80%' } });
  }

  const chips = qsa('.client-chip');
  if (chips.length) {
    gsap.from(chips, { scale: 0.8, opacity: 0, stagger: { each: 0.06, from: 'center' },
      duration: 0.55, ease: 'back.out(2)',
      scrollTrigger: { trigger: '.clients-grid', start: 'top 85%' } });
  }

  const ctaBanner = qs('.cta-banner');
  if (ctaBanner) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: ctaBanner, start: 'top 75%' } });
    tl.from('.cta-inner h2', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' })
      .from('.cta-inner p',  { y: 25, opacity: 0, duration: 0.6 }, '-=0.5')
      .from('.cta-btns .btn', { scale: 0.8, opacity: 0, stagger: 0.1, duration: 0.5, ease: 'back.out(2)' }, '-=0.3');
  }
}

/* ══════════════════════════════════════════
   COUNTERS
══════════════════════════════════════════ */
function initCounters() {
  qsa('[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target, duration: 2.5, ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.round(obj.val); }
        });
      }
    });
  });
}

/* ══════════════════════════════════════════
   STATS
══════════════════════════════════════════ */
function initStats() {
  const items = qsa('.stat-item');
  if (!items.length) return;
  gsap.from(items, { y: 40, opacity: 0, stagger: 0.12, duration: 0.75, ease: 'power3.out',
    scrollTrigger: { trigger: '.stats-section', start: 'top 80%' } });
}

/* ══════════════════════════════════════════
   PORTFOLIO SLIDER ← MAIN FIX
══════════════════════════════════════════ */
function initPortfolioSlider() {
  const sliderContainer = qs('.slider-container');
  if (!sliderContainer) return;

  const viewport  = sliderContainer.querySelector('.slider-viewport');
  const track     = sliderContainer.querySelector('.portfolio-track');
  const prevBtn   = sliderContainer.querySelector('.slider-prev');
  const nextBtn   = sliderContainer.querySelector('.slider-next');
  const dotsWrap  = qs('.slider-dots');
  const curEl     = qs('.slide-current');
  const totEl     = qs('.slide-total');

  if (!track || !prevBtn || !nextBtn) return;

  const cards = qsa('.port-card', track);
  let current = 0;
  let perPage  = 3;
  let total    = 1;

  function getPerPage() {
    if (window.innerWidth < 640)  return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function setup() {
    perPage = getPerPage();
    total   = Math.ceil(cards.length / perPage);
    current = 0;

    const GAP  = 24;
    const cardW = Math.floor((viewport.offsetWidth - GAP * (perPage - 1)) / perPage);

    cards.forEach(c => {
      c.style.width    = cardW + 'px';
      c.style.flexShrink = '0';
    });

    // track: ensure no transform lingers
    gsap.set(track, { x: 0 });

    // Build dots
    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Slide group ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
      }
    }

    if (totEl) totEl.textContent = total;
    goTo(0, true); // instant on setup
  }

  function goTo(idx, instant = false) {
    current = Math.max(0, Math.min(idx, total - 1));

    const GAP   = 24;
    const cardW = cards[0].offsetWidth;
    const offset = current * perPage * (cardW + GAP);

    gsap.to(track, {
      x: -offset,
      duration: instant ? 0 : 0.65,
      ease: 'power3.inOut'
    });

    // Dots
    qsa('.slider-dot', dotsWrap || document).forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });

    // Counter
    if (curEl) curEl.textContent = current + 1;

    // Arrows
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current >= total - 1;
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Touch / swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  // Keyboard (when slider is in view)
  document.addEventListener('keydown', e => {
    const r = sliderContainer.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      if (e.key === 'ArrowLeft')  goTo(current - 1);
      if (e.key === 'ArrowRight') goTo(current + 1);
    }
  });

  // Init & re-init on resize
  setup();
  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(setup, 220);
  });
}

/* ══════════════════════════════════════════
   PROJECT MODAL
══════════════════════════════════════════ */
function initProjectModal() {
  const modal = qs('.project-modal');
  if (!modal) return;

  const closeBtn    = modal.querySelector('.modal-close');
  const modalThumb  = modal.querySelector('.modal-thumb');
  const modalCat    = modal.querySelector('.modal-cat');
  const modalTitle  = modal.querySelector('.modal-title');
  const modalLoc    = modal.querySelector('.modal-location span');
  const modalDesc   = modal.querySelector('.modal-desc');
  const modalTags   = modal.querySelector('.modal-tags');
  const modalDur    = modal.querySelector('.modal-dur-val');
  const modalLabel  = modal.querySelector('.modal-color-text');

  function openModal(id) {
    const p = PROJECT_DATA[id];
    if (!p) return;

    // Populate
    modalThumb.style.background = p.bg;
    if (modalLabel) { modalLabel.textContent = p.label; modalLabel.style.color = p.text; }
    if (modalCat)   modalCat.textContent   = p.category;
    if (modalTitle) modalTitle.textContent = p.name;
    if (modalLoc)   modalLoc.textContent   = `${p.location} · ${p.year}`;
    if (modalDesc)  modalDesc.textContent  = p.desc;
    if (modalDur)   modalDur.textContent   = p.duration;
    if (modalTags) {
      modalTags.innerHTML = p.deliverables
        .map(d => `<span class="modal-tag">${d}</span>`).join('');
    }

    modal.classList.add('open');
    document.body.classList.add('no-scroll');

    gsap.fromTo(modal.querySelector('.modal-card'),
      { y: 60, opacity: 0, scale: 0.95 },
      { y: 0,  opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' }
    );
  }

  function closeModal() {
    gsap.to(modal.querySelector('.modal-card'), {
      y: 40, opacity: 0, scale: 0.96, duration: 0.35, ease: 'power2.in',
      onComplete: () => {
        modal.classList.remove('open');
        document.body.classList.remove('no-scroll');
      }
    });
  }

  // Wire up all project trigger buttons
  qsa('[data-project]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      openModal(btn.dataset.project);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
}

/* ══════════════════════════════════════════
   BACK TO TOP
══════════════════════════════════════════ */
function initBackToTop() {
  const btn = qs('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ══════════════════════════════════════════
   PARALLAX
══════════════════════════════════════════ */
function initParallax() {
  const heroBg = qs('.hero-bg');
  if (!heroBg) return;
  gsap.to(heroBg, {
    yPercent: 25, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });
}

/* ══════════════════════════════════════════
   WORK FILTER
══════════════════════════════════════════ */
function initFilter() {
  const btns  = qsa('.filter-btn');
  const cards = qsa('[data-cat]');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;

      cards.forEach(card => {
        const match = cat === 'all' || card.dataset.cat === cat;
        gsap.to(card, {
          opacity: match ? 1 : 0.18,
          scale:   match ? 1 : 0.97,
          duration: 0.4,
          ease: 'power2.out'
        });
        card.style.pointerEvents = match ? 'auto' : 'none';
      });
    });
  });
}

/* ══════════════════════════════════════════
   MAGNETIC BUTTONS
══════════════════════════════════════════ */
function initMagnetic() {
  qsa('.btn-magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r  = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width  / 2);
      const dy = e.clientY - (r.top  + r.height / 2);
      gsap.to(btn, { x: dx * 0.3, y: dy * 0.3, duration: 0.35, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

/* ══════════════════════════════════════════
   ABOUT BANNER REVEAL
══════════════════════════════════════════ */
function initAboutBanner() {
  const section = qs('.about-banner-section');
  if (!section) return;
  const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 70%' } });
  tl.from('.about-visual-block', { x: -60, opacity: 0, duration: 0.9, ease: 'power3.out' })
    .from('.about-content',      { x: 60,  opacity: 0, duration: 0.9, ease: 'power3.out' }, '<0.1')
    .from('.about-float-badge',  { scale: 0, rotation: -10, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, '-=0.4')
    .from('.about-feature',      { x: -20, opacity: 0, stagger: 0.1, duration: 0.5 }, '-=0.3');
}

/* ══════════════════════════════════════════
   CARD FLOATS (hero visual)
══════════════════════════════════════════ */
function initCardFloats() {
  qsa('.hero-card-float').forEach((card, i) => {
    gsap.to(card, {
      y: i%2===0 ? -8 : 8, duration: 2.5 + i * 0.5,
      ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i * 0.8
    });
  });
}

/* ══════════════════════════════════════════
   CONTACT FORM
══════════════════════════════════════════ */
function initForm() {
  const form = qs('.contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    gsap.to(btn, {
      scale: 0.96, duration: 0.1,
      onComplete: () => {
        gsap.to(btn, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
        btn.innerHTML = '<i class="fas fa-check"></i> Sent — we\'ll reply within 2 days.';
        btn.style.background = '#2D6A4F';
        btn.disabled = true;
      }
    });
  });
}

/* ══════════════════════════════════════════
   GSAP MARQUEE
══════════════════════════════════════════ */
function initMarquee() {
  qsa('.marquee-track').forEach(track => {
    const clone  = track.cloneNode(true);
    track.parentElement.appendChild(clone);
    const totalW = track.offsetWidth;
    gsap.fromTo([track, clone], { x: 0 }, {
      x: -totalW, duration: 28, ease: 'none', repeat: -1,
      modifiers: { x: gsap.utils.unitize(x => parseFloat(x) % totalW) }
    });
  });
}

/* ══════════════════════════════════════════
   WHATSAPP ENTRANCE
══════════════════════════════════════════ */
function initWhatsapp() {
  const btn = qs('.whatsapp-float');
  if (!btn) return;
  gsap.from(btn, { scale: 0, opacity: 0, duration: 0.6, ease: 'back.out(2)', delay: 3 });
}

/* ══════════════════════════════════════════
   SERVICE ICON BOUNCE
══════════════════════════════════════════ */
function initServiceHovers() {
  qsa('.service-card').forEach(card => {
    const icon = card.querySelector('.service-icon-box');
    if (!icon) return;
    card.addEventListener('mouseenter', () =>
      gsap.to(icon, { y: -6, rotation: 5, duration: 0.35, ease: 'power2.out' })
    );
    card.addEventListener('mouseleave', () =>
      gsap.to(icon, { y: 0, rotation: 0, duration: 0.5, ease: 'elastic.out(1.2, 0.4)' })
    );
  });
}

/* ══════════════════════════════════════════
   INIT ALL
══════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initPageTransitions();
  initCursor();
  initNav();
  initScrollProgress();
  initParallax();
  initScrollReveals();
  initCounters();
  initStats();
  initPortfolioSlider();   // ← replaces old horizontal scroll
  initProjectModal();
  initMagnetic();
  initAboutBanner();
  initCardFloats();
  initFilter();
  initForm();
  initMarquee();
  initWhatsapp();
  initServiceHovers();
  initBackToTop();
});

let _resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(_resizeTimer);
  _resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 250);
});
