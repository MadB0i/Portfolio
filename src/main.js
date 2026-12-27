import './styles/main.css';
import {
  PROFILE,
  SECTIONS,
  NAVIGATION,
  FEATURED_PROJECTS,
  ADDITIONAL_PROJECTS,
  RESEARCH_PAPERS,
} from './data/portfolio.js';
import {
  setCatMood,
  CAT_PRESENTER_NOTES,
  CAT_POKE_QUIPS,
  CAT_PURR_QUIPS,
} from './components/cat.js';
import {
  PROJECT_THEMES,
  renderChrome,
  renderHero,
  renderMarquee,
  renderWork,
  renderResearch,
  renderExperienceAndEducation,
  renderSkills,
  renderContact,
} from './components/render.js';
import { initMotion } from './motion/effects.js';

renderChrome();
renderHero();
renderMarquee();
renderWork();
renderResearch();
renderExperienceAndEducation();
renderSkills();
renderContact();

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const liveStatus = document.getElementById('live-status');
const announce = (msg) => {
  if (liveStatus) liveStatus.textContent = msg;
};

/* ==========================================================================
   Zero-Jank Scroll-Driven Slide Deck + Cat Hop & Dynamic Color Worlds
   ========================================================================== */

const runway = document.getElementById('deck-runway');
const stage = document.getElementById('deck-stage');
const counterEl = document.getElementById('slide-counter');
const prevBtn = document.getElementById('deck-prev');
const nextBtn = document.getElementById('deck-next');
const deckPresenter = document.getElementById('deck-presenter');
const deckBubble = document.getElementById('deck-bubble');
const deckQuoteEl = document.getElementById('deck-cat-quote');
const catMount = document.getElementById('presenter-cat-mount');
const deckCatEl = document.querySelector('[data-cat-id="deck"]');
const dotsWrap = document.getElementById('mobile-dots');

const allSlides = [...document.querySelectorAll('.deck-slide')];
const allPills = [...document.querySelectorAll('[data-slide-go]')];
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const desktopMQ = window.matchMedia('(min-width: 960px)');

let visibleSlides = [...allSlides];
let activeIdx = 0;
let shipsafeSafe = false;
let suppressScrollSync = false;

// Cached runway scroll bounds (updated ONLY on init/filter/resize — NEVER during scroll!)
let cachedRunwayTop = 0;
let cachedRunwayScrollable = 1;

function pad2(n) {
  return String(n).padStart(2, '0');
}

function updateRunwayMetrics() {
  if (!runway) return;
  if (!desktopMQ.matches || visibleSlides.length <= 1) {
    runway.style.height = 'auto';
    cachedRunwayTop = 0;
    cachedRunwayScrollable = 1;
    return;
  }
  runway.style.height = `calc(100vh + ${(visibleSlides.length - 1) * 54}vh)`;
  const rect = runway.getBoundingClientRect();
  cachedRunwayTop = rect.top + window.scrollY;
  cachedRunwayScrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
}

function renderMobileDots() {
  if (!dotsWrap) return;
  dotsWrap.innerHTML = visibleSlides
    .map(
      (_, i) =>
        `<button type="button" class="m-dot ${i === activeIdx ? 'is-active' : ''}" aria-label="Go to slide ${i + 1}" data-dot-idx="${i}"></button>`,
    )
    .join('');
}

function bounceCatPresenter() {
  if (prefersReduced) return;
  if (catMount) {
    catMount.classList.remove('is-hopping');
    void catMount.offsetWidth;
    catMount.classList.add('is-hopping');
  }
  if (deckBubble) {
    deckBubble.classList.remove('is-popping');
    void deckBubble.offsetWidth;
    deckBubble.classList.add('is-popping');
  }
}

function updateDeckCatAndTheme(projId, { bounce = false } = {}) {
  const note = CAT_PRESENTER_NOTES[projId];
  const themeMeta = PROJECT_THEMES[projId] || { name: 'emerald' };
  const themeName = projId === 'shipsafe' && shipsafeSafe ? themeMeta.safeName : themeMeta.name;

  deckPresenter?.setAttribute('data-theme', themeName);
  const shipPill = document.querySelector('[data-slide-go="shipsafe"]');
  if (shipPill) shipPill.setAttribute('data-theme', shipsafeSafe ? 'emerald' : 'rose');

  if (note && deckCatEl) {
    if (projId === 'shipsafe' && shipsafeSafe) {
      setCatMood(deckCatEl, 'verified');
      if (deckQuoteEl) deckQuoteEl.textContent = note.quoteSafe;
    } else {
      setCatMood(deckCatEl, note.mood);
      if (deckQuoteEl) deckQuoteEl.textContent = note.quote;
    }
  }
  if (bounce) bounceCatPresenter();
}

function setActiveSlide(idx, { scrollDeck = false, bounce = true } = {}) {
  if (!visibleSlides.length) return;
  const clamped = Math.max(0, Math.min(visibleSlides.length - 1, idx));
  const changed = clamped !== activeIdx;
  if (stage) stage.setAttribute('data-dir', clamped >= activeIdx ? 'forward' : 'backward');
  activeIdx = clamped;

  const activeSlide = visibleSlides[activeIdx];
  const activeId = activeSlide.getAttribute('data-project-id');

  visibleSlides.forEach((slide, i) => {
    const state = i === activeIdx ? 'active' : i < activeIdx ? 'prev' : 'next';
    slide.setAttribute('data-state', state);
    slide.classList.toggle('is-active', i === activeIdx);
  });

  allPills.forEach((pill) => {
    const active = pill.getAttribute('data-slide-go') === activeId;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', String(active));
  });

  if (counterEl) counterEl.textContent = `${pad2(activeIdx + 1)} / ${pad2(visibleSlides.length)}`;
  if (prevBtn) prevBtn.disabled = activeIdx === 0;
  if (nextBtn) nextBtn.disabled = activeIdx === visibleSlides.length - 1;

  dotsWrap?.querySelectorAll('.m-dot').forEach((d, i) => {
    d.classList.toggle('is-active', i === activeIdx);
  });

  updateDeckCatAndTheme(activeId, { bounce: bounce && changed });

  if (scrollDeck) {
    if (desktopMQ.matches && visibleSlides.length > 1) {
      suppressScrollSync = true;
      const targetY = cachedRunwayTop + (activeIdx / (visibleSlides.length - 1)) * cachedRunwayScrollable;
      window.scrollTo({ top: targetY, behavior: prefersReduced ? 'auto' : 'smooth' });
      window.setTimeout(() => {
        suppressScrollSync = false;
      }, 620);
    } else if (!desktopMQ.matches && stage) {
      activeSlide.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
    }
  }
}

// Unified single rAF scroll loop (ZERO layout reads!)
const motion = initMotion({
  onScrollFrame(y) {
    if (suppressScrollSync || !desktopMQ.matches || visibleSlides.length <= 1) return;
    const progress = Math.min(1, Math.max(0, (y - cachedRunwayTop) / cachedRunwayScrollable));
    const targetIdx = Math.round(progress * (visibleSlides.length - 1));
    if (targetIdx !== activeIdx) setActiveSlide(targetIdx);
  },
});

if ('ResizeObserver' in window && runway) {
  let roTimer = 0;
  const ro = new ResizeObserver(() => {
    window.clearTimeout(roTimer);
    roTimer = window.setTimeout(() => {
      updateRunwayMetrics();
      motion.refreshBounds();
    }, 100);
  });
  ro.observe(document.body);
}

// Mobile horizontal scroll-snap sync
let mobileScrollTimer = 0;
stage?.addEventListener(
  'scroll',
  () => {
    if (desktopMQ.matches) return;
    window.clearTimeout(mobileScrollTimer);
    mobileScrollTimer = window.setTimeout(() => {
      const stageCenter = stage.scrollLeft + stage.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      visibleSlides.forEach((s, i) => {
        const center = s.offsetLeft + s.offsetWidth / 2;
        const d = Math.abs(center - stageCenter);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      if (best !== activeIdx) setActiveSlide(best);
    }, 60);
  },
  { passive: true },
);

function applyFilter(category) {
  filterButtons.forEach((btn) => {
    const active = btn.getAttribute('data-filter') === category;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  visibleSlides = allSlides.filter(
    (s) => category === 'all' || s.getAttribute('data-category') === category,
  );
  allSlides.forEach((s) => {
    s.hidden = !visibleSlides.includes(s);
  });
  allPills.forEach((p) => {
    p.hidden = category !== 'all' && p.getAttribute('data-category') !== category;
  });

  updateRunwayMetrics();
  motion.refreshBounds();
  renderMobileDots();
  setActiveSlide(0, { scrollDeck: false, bounce: true });
  if (!desktopMQ.matches && stage) stage.scrollLeft = 0;
  announce(`Showing ${visibleSlides.length} project slide${visibleSlides.length === 1 ? '' : 's'}.`);
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-filter')));
});

allPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const id = pill.getAttribute('data-slide-go');
    const idx = visibleSlides.findIndex((s) => s.getAttribute('data-project-id') === id);
    if (idx >= 0) setActiveSlide(idx, { scrollDeck: true });
  });
});

prevBtn?.addEventListener('click', () => setActiveSlide(activeIdx - 1, { scrollDeck: true }));
nextBtn?.addEventListener('click', () => setActiveSlide(activeIdx + 1, { scrollDeck: true }));

dotsWrap?.addEventListener('click', (e) => {
  const dot = e.target.closest('[data-dot-idx]');
  if (dot) setActiveSlide(Number(dot.getAttribute('data-dot-idx')), { scrollDeck: true });
});

desktopMQ.addEventListener('change', () => {
  updateRunwayMetrics();
  motion.refreshBounds();
  setActiveSlide(activeIdx, { scrollDeck: false, bounce: false });
});

window.addEventListener('resize', () => {
  updateRunwayMetrics();
}, { passive: true });

// Init deck
updateRunwayMetrics();
motion.refreshBounds();
renderMobileDots();
setActiveSlide(0, { scrollDeck: false, bounce: false });

document.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const dialog = document.getElementById('lightbox-dialog');
  const drawer = document.getElementById('mobile-drawer');
  if (dialog?.open || (drawer && !drawer.hidden)) return;
  if (e.target.closest('input, textarea, select, [role="tablist"]')) return;
  const workSec = document.getElementById('work');
  if (!workSec) return;
  const rect = workSec.getBoundingClientRect();
  if (rect.bottom < 120 || rect.top > window.innerHeight - 120) return;
  e.preventDefault();
  setActiveSlide(activeIdx + (e.key === 'ArrowRight' ? 1 : -1), { scrollDeck: true });
});

/* ==========================================================================
   Interactive Cat Poking / Petting
   ========================================================================== */

let pokeIdx = 0;
let purrIdx = 0;

document.addEventListener('click', (e) => {
  const catBtn = e.target.closest('.cat-btn');
  if (!catBtn) return;

  catBtn.classList.remove('is-poked');
  void catBtn.offsetWidth;
  catBtn.classList.add('is-poked');

  const cid = catBtn.getAttribute('data-cat-id');
  if (cid === 'hero') {
    const quote = CAT_POKE_QUIPS[pokeIdx++ % CAT_POKE_QUIPS.length];
    const span = document.querySelector('[data-bubble="hero"] span');
    if (span) span.textContent = quote;
    announce(quote);
  } else if (cid === 'deck') {
    const quote = CAT_POKE_QUIPS[pokeIdx++ % CAT_POKE_QUIPS.length];
    if (deckQuoteEl) deckQuoteEl.textContent = quote;
    announce(quote);
  } else if (cid === 'contact') {
    setCatMood(catBtn, 'purr');
    const quote = CAT_PURR_QUIPS[purrIdx++ % CAT_PURR_QUIPS.length];
    const el = document.getElementById('contact-cat-quote');
    if (el) el.textContent = quote;
    announce(quote);
  }
});

/* ==========================================================================
   Paw-Stamp Finale ("APPROVED · HIRE MADB0I")
   ========================================================================== */

const stampBtn = document.getElementById('paw-stamp-btn');
const stampLabel = document.getElementById('paw-stamp-label');
const finaleCard = document.getElementById('contact-finale-card');
const burstEl = document.getElementById('stamp-burst');
const contactCatEl = document.querySelector('[data-cat-id="contact"]');

function spawnBurst() {
  if (!burstEl || prefersReduced) return;
  burstEl.innerHTML = '';
  const dirs = [
    [-70, -45], [-40, -68], [20, -72], [68, -46],
    [82, 4], [58, 52], [0, 66], [-62, 48],
  ];
  dirs.forEach(([x, y]) => {
    const dot = document.createElement('span');
    dot.className = 'burst-dot';
    dot.style.setProperty('--bx', `${x}px`);
    dot.style.setProperty('--by', `${y}px`);
    burstEl.appendChild(dot);
  });
  window.setTimeout(() => {
    if (burstEl) burstEl.innerHTML = '';
  }, 650);
}

stampBtn?.addEventListener('click', () => {
  const stamped = !finaleCard?.classList.contains('is-stamped');
  finaleCard?.classList.toggle('is-stamped', stamped);
  stampBtn.setAttribute('aria-pressed', String(stamped));
  if (stampLabel) stampLabel.textContent = stamped ? 'Paw Stamped ✓' : 'Drop a Paw Stamp';
  if (stamped) {
    spawnBurst();
    if (contactCatEl) setCatMood(contactCatEl, 'purr');
    const quote = document.getElementById('contact-cat-quote');
    if (quote) quote.textContent = 'Approved! Grab his Email & Resume PDF!';
    announce('Approved! Hire MadB0i paw stamp applied.');
  } else {
    announce('Paw stamp cleared.');
  }
});

/* ==========================================================================
   Project Screenshot Tabs + LLM Dark-Glass Bench Animation + Lightbox
   ========================================================================== */

const dialog = document.getElementById('lightbox-dialog');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxProject = document.getElementById('lightbox-project');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxStage = dialog?.querySelector('.lightbox-stage');

let lastFocusedBeforeModal = null;
let galleryItems = [];
let galleryIndex = 0;

function renderLightboxSlide() {
  const item = galleryItems[galleryIndex];
  if (!item || !lightboxImg) return;
  lightboxProject.textContent = item.project;
  lightboxTitle.textContent = item.title;
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
  lightboxCaption.textContent = item.caption;
  lightboxStage?.classList.toggle('is-paper', Boolean(item.isPaper));

  const multi = galleryItems.length > 1;
  if (lightboxPrev) lightboxPrev.hidden = !multi;
  if (lightboxNext) lightboxNext.hidden = !multi;
  if (lightboxCounter) {
    lightboxCounter.hidden = !multi;
    lightboxCounter.textContent = `${galleryIndex + 1} / ${galleryItems.length}`;
  }
}

function openLightbox(items, startIndex = 0) {
  if (!dialog || !items.length) return;
  lastFocusedBeforeModal = document.activeElement;
  galleryItems = items;
  galleryIndex = Math.max(0, Math.min(items.length - 1, startIndex));
  renderLightboxSlide();
  dialog.showModal();
  lightboxClose?.focus();
}

function stepLightbox(delta) {
  if (galleryItems.length < 2) return;
  galleryIndex = (galleryIndex + delta + galleryItems.length) % galleryItems.length;
  renderLightboxSlide();
}

function closeLightbox() {
  if (dialog?.open) dialog.close();
}

lightboxPrev?.addEventListener('click', () => stepLightbox(-1));
lightboxNext?.addEventListener('click', () => stepLightbox(1));
lightboxClose?.addEventListener('click', closeLightbox);
dialog?.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
});
dialog?.addEventListener('click', (e) => { if (e.target === dialog) closeLightbox(); });
dialog?.addEventListener('close', () => {
  galleryItems = [];
  if (lastFocusedBeforeModal?.isConnected) lastFocusedBeforeModal.focus();
});

function activateProjectTab(exhibit, tabIndex) {
  const projectId = exhibit.getAttribute('data-exhibit');
  const proj = FEATURED_PROJECTS.find((p) => p.id === projectId);
  if (!proj) return;

  exhibit.querySelectorAll('[data-exhibit-tab]').forEach((t, idx) => {
    const active = idx === tabIndex;
    t.setAttribute('aria-selected', String(active));
    t.tabIndex = active ? 0 : -1;
  });
  exhibit.querySelectorAll('[data-exhibit-panel]').forEach((panel, idx) => {
    panel.hidden = idx !== tabIndex;
  });

  const captionEl = exhibit.querySelector('[data-exhibit-caption]');
  if (captionEl) {
    if (projectId === 'offline-security-llms' && tabIndex === 1) {
      captionEl.textContent = '2-stage QLoRA distillation (~3,200 traces) — runs locally via Ollama / llama.cpp with zero cloud dependency.';
      const bench = exhibit.querySelector('[data-benchmark-panel]');
      if (bench) {
        bench.classList.remove('is-bar-live');
        requestAnimationFrame(() => bench.classList.add('is-bar-live'));
      }
    } else if (proj.screenshots[tabIndex]) {
      captionEl.textContent = proj.screenshots[tabIndex].caption;
    }
  }
  exhibit.dataset.activeIndex = String(tabIndex);

  if (projectId === 'shipsafe') {
    shipsafeSafe = tabIndex === 1;
    exhibit.setAttribute('data-ide-state', shipsafeSafe ? 'safe' : 'danger');
    const stageWrap = exhibit.closest('[data-ide-stage]');
    const slide = exhibit.closest('.deck-slide');
    const theme = shipsafeSafe ? 'emerald' : 'rose';
    stageWrap?.setAttribute('data-theme', theme);
    slide?.setAttribute('data-theme', theme);

    const pill = document.querySelector('[data-status-pill="shipsafe"]');
    if (pill) pill.textContent = shipsafeSafe ? 'Verified · 100/100' : 'Blocked · 0/100';

    if (visibleSlides[activeIdx]?.getAttribute('data-project-id') === 'shipsafe') {
      updateDeckCatAndTheme('shipsafe', { bounce: true });
    }
  }
}

document.querySelectorAll('[data-exhibit]').forEach((exhibit) => {
  exhibit.dataset.activeIndex = '0';
  exhibit.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-exhibit-tab]');
    if (tab) {
      activateProjectTab(exhibit, Number(tab.getAttribute('data-exhibit-tab')));
      return;
    }
    const zoomTrigger = e.target.closest('[data-zoom-project]');
    if (!zoomTrigger) return;
    const projectId = zoomTrigger.getAttribute('data-zoom-project');
    const proj = FEATURED_PROJECTS.find((p) => p.id === projectId);
    if (!proj?.screenshots.length) return;
    const explicitIdx = zoomTrigger.getAttribute('data-zoom-index');
    const startIdx = explicitIdx !== null ? Number(explicitIdx) : Number(exhibit.dataset.activeIndex || '0');
    const safeIdx = Math.min(startIdx, proj.screenshots.length - 1);
    openLightbox(
      proj.screenshots.map((shot) => ({
        project: `${proj.index} / ${proj.name}`,
        title: shot.label,
        src: shot.src,
        alt: `${proj.name} — ${shot.label}: ${shot.caption}`,
        caption: shot.caption,
        isPaper: shot.frame === 'paper',
      })),
      safeIdx,
    );
  });

  if (exhibit.querySelector('[data-exhibit-tab]')) {
    exhibit.addEventListener('keydown', (e) => {
      const tabs = [...exhibit.querySelectorAll('[data-exhibit-tab]')];
      const cur = tabs.indexOf(document.activeElement);
      if (cur === -1) return;
      let next = -1;
      if (e.key === 'ArrowRight') next = (cur + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (cur - 1 + tabs.length) % tabs.length;
      if (next >= 0) {
        e.preventDefault();
        activateProjectTab(exhibit, next);
        tabs[next].focus();
      }
    });
  }
});

document.addEventListener('click', (e) => {
  const zoomAdd = e.target.closest('[data-zoom-additional]');
  if (zoomAdd) {
    const proj = ADDITIONAL_PROJECTS.find((p) => p.id === zoomAdd.getAttribute('data-zoom-additional'));
    if (!proj?.screenshot) return;
    openLightbox([
      {
        project: proj.name,
        title: proj.screenshot.label,
        src: proj.screenshot.src,
        alt: proj.screenshot.alt,
        caption: proj.screenshot.caption,
        isPaper: false,
      },
    ]);
    return;
  }

  const zoomChart = e.target.closest('[data-zoom-chart]');
  if (!zoomChart) return;
  const paper = RESEARCH_PAPERS.find((r) => r.index === zoomChart.getAttribute('data-zoom-chart'));
  if (!paper?.chart) return;
  openLightbox([
    {
      project: `${paper.index} / Research Figure`,
      title: paper.title,
      src: paper.chart.src,
      alt: paper.chart.alt,
      caption: paper.chart.caption,
      isPaper: true,
    },
  ]);
});

/* ==========================================================================
   Navigation, Drawer & Copy Email
   ========================================================================== */

const drawer = document.getElementById('mobile-drawer');
const menuToggle = document.getElementById('menu-toggle');
const menuClose = document.getElementById('menu-close');
const drawerBackdrop = document.getElementById('drawer-backdrop');
const mainLandmark = document.getElementById('main');
const siteHeader = document.getElementById('site-header');

const setInert = (state) => {
  if (mainLandmark) mainLandmark.inert = state;
  if (siteHeader) siteHeader.inert = state;
};

function openDrawer() {
  if (!drawer) return;
  drawer.hidden = false;
  menuToggle?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  setInert(true);
  menuClose?.focus();
}

function closeDrawer(restore = true) {
  if (!drawer || drawer.hidden) return;
  drawer.hidden = true;
  menuToggle?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  setInert(false);
  if (restore) menuToggle?.focus();
}

menuToggle?.addEventListener('click', () => (drawer?.hidden ? openDrawer() : closeDrawer()));
menuClose?.addEventListener('click', () => closeDrawer(true));
drawerBackdrop?.addEventListener('click', () => closeDrawer(true));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer && !drawer.hidden) closeDrawer(true); });

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-scroll]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href?.startsWith('#')) return;
  e.preventDefault();
  if (drawer && !drawer.hidden) closeDrawer(false);
  motion.scrollTo(href);
});

const navLinks = [...document.querySelectorAll('[data-nav]')];
if (navLinks.length && 'IntersectionObserver' in window) {
  const byId = Object.fromEntries(navLinks.map((l) => [l.dataset.nav, l]));
  const navObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) => l.classList.remove('is-active'));
        byId[entry.target.id]?.classList.add('is-active');
      });
    },
    { rootMargin: '-30% 0px -60% 0px' },
  );
  NAVIGATION.forEach(({ id }) => {
    const sec = document.getElementById(id);
    if (sec) navObs.observe(sec);
  });
}

let copyTimer = 0;
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-copy-email]');
  if (!btn) return;
  const email = PROFILE.email;
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = email;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  btn.classList.add('is-copied');
  const lbl = btn.querySelector('[data-copy-label]');
  if (lbl) lbl.textContent = SECTIONS.contact.copiedBtnLabel;
  announce(`Copied ${email} to clipboard.`);
  window.clearTimeout(copyTimer);
  copyTimer = window.setTimeout(() => {
    btn.classList.remove('is-copied');
    if (lbl) lbl.textContent = SECTIONS.contact.primaryCtaLabel;
  }, 2400);
});
