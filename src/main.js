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
  renderChrome,
  renderHero,
  renderMarquee,
  renderWork,
  renderResearch,
  renderExperienceAndEducation,
  renderSkills,
  renderContact,
} from './components/render.js';
import { initMotion, positionGlidePill } from './motion/effects.js';

renderChrome();
renderHero();
renderMarquee();
renderWork();
renderResearch();
renderExperienceAndEducation();
renderSkills();
renderContact();

const motion = initMotion();
const liveStatus = document.getElementById('live-status');
const announce = (msg) => {
  if (liveStatus) liveStatus.textContent = msg;
};

/* ==========================================================================
   Roving Tabindex Helper for Accessible Tablists
   ========================================================================== */

function setupRovingTablist(container, tabSelector, onActivate) {
  container.addEventListener('keydown', (e) => {
    const tabs = [...container.querySelectorAll(tabSelector)];
    const currentIdx = tabs.indexOf(document.activeElement);
    if (currentIdx === -1) return;

    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;

    if (nextIdx >= 0) {
      e.preventDefault();
      onActivate(tabs[nextIdx]);
      tabs[nextIdx]?.focus();
    }
  });
}

/* ==========================================================================
   Category Filtering (with Gliding Pill + Opacity Transition)
   ========================================================================== */

const filterBar = document.querySelector('.filter-bar');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const projectCards = [...document.querySelectorAll('#projects-container [data-category]')];
let filterTimer = 0;

function applyCategoryFilter(category, activeBtn) {
  window.clearTimeout(filterTimer);
  filterButtons.forEach((btn) => {
    const active = btn.getAttribute('data-filter') === category;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  if (filterBar && activeBtn) positionGlidePill(filterBar, activeBtn);

  const matching = [];
  const hiding = [];
  projectCards.forEach((card) => {
    const show = category === 'all' || card.getAttribute('data-category') === category;
    if (show) matching.push(card);
    else hiding.push(card);
  });

  hiding.forEach((card) => card.classList.add('is-filtered-out'));
  matching.forEach((card) => {
    card.hidden = false;
    card.classList.add('is-visible');
    requestAnimationFrame(() => card.classList.remove('is-filtered-out'));
  });

  filterTimer = window.setTimeout(() => {
    hiding.forEach((card) => {
      if (card.classList.contains('is-filtered-out')) card.hidden = true;
    });
    motion.syncPills();
  }, 210);

  announce(`Showing ${matching.length} project${matching.length === 1 ? '' : 's'} in ${activeBtn.textContent.trim()}.`);
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    applyCategoryFilter(btn.getAttribute('data-filter'), btn);
  });
});

/* ==========================================================================
   Project Screenshot Switcher + Reactive Aura + Gliding Tabs + Lightbox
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
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    stepLightbox(-1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    stepLightbox(1);
  }
});

dialog?.addEventListener('click', (e) => {
  if (e.target === dialog) closeLightbox();
});

dialog?.addEventListener('close', () => {
  galleryItems = [];
  if (lastFocusedBeforeModal?.isConnected) lastFocusedBeforeModal.focus();
});

function activateProjectTab(exhibit, tabIndex) {
  const projectId = exhibit.getAttribute('data-exhibit');
  const proj = FEATURED_PROJECTS.find((p) => p.id === projectId);
  if (!proj) return;

  const tabs = [...exhibit.querySelectorAll('[data-exhibit-tab]')];
  tabs.forEach((t, idx) => {
    const active = idx === tabIndex;
    t.setAttribute('aria-selected', String(active));
    t.tabIndex = active ? 0 : -1;
  });

  const group = exhibit.querySelector('[data-glide-group]');
  if (group && tabs[tabIndex]) positionGlidePill(group, tabs[tabIndex]);

  exhibit.querySelectorAll('[data-exhibit-panel]').forEach((panel, idx) => {
    panel.hidden = idx !== tabIndex;
  });

  const captionEl = exhibit.querySelector('[data-exhibit-caption]');
  if (captionEl && proj.screenshots[tabIndex]) {
    captionEl.textContent = proj.screenshots[tabIndex].caption;
  }

  // Reactive aura for ShipSafe IDE toggle (crimson ↔ emerald)
  if (projectId === 'shipsafe') {
    const ideWrap = exhibit.closest('[data-ide-aura]');
    if (ideWrap) ideWrap.setAttribute('data-ide-aura', tabIndex === 0 ? 'danger' : 'safe');
  }

  exhibit.dataset.activeIndex = String(tabIndex);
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
    const items = proj.screenshots.map((shot) => ({
      project: `${proj.index} / ${proj.name}`,
      title: shot.label,
      src: shot.src,
      alt: `${proj.name} — ${shot.label}: ${shot.caption}`,
      caption: shot.caption,
      isPaper: shot.frame === 'paper',
    }));
    openLightbox(items, startIdx);
  });

  if (exhibit.querySelector('[data-exhibit-tab]')) {
    setupRovingTablist(exhibit, '[data-exhibit-tab]', (tab) => {
      activateProjectTab(exhibit, Number(tab.getAttribute('data-exhibit-tab')));
    });
  }
});

document.addEventListener('click', (e) => {
  const zoomAdditional = e.target.closest('[data-zoom-additional]');
  if (zoomAdditional) {
    const proj = ADDITIONAL_PROJECTS.find((p) => p.id === zoomAdditional.getAttribute('data-zoom-additional'));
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
   Navigation, Mobile Drawer & Active Section Tracking
   ========================================================================== */

const drawer = document.getElementById('mobile-drawer');
const menuToggle = document.getElementById('menu-toggle');
const menuClose = document.getElementById('menu-close');
const drawerBackdrop = document.getElementById('drawer-backdrop');
const mainLandmark = document.getElementById('main');
const siteHeader = document.getElementById('site-header');

function setBackgroundInert(state) {
  if (mainLandmark) mainLandmark.inert = state;
  if (siteHeader) siteHeader.inert = state;
}

function openDrawer() {
  if (!drawer) return;
  drawer.hidden = false;
  menuToggle?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  setBackgroundInert(true);
  menuClose?.focus();
}

function closeDrawer(restoreFocus = true) {
  if (!drawer || drawer.hidden) return;
  drawer.hidden = true;
  menuToggle?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  setBackgroundInert(false);
  if (restoreFocus) menuToggle?.focus();
}

menuToggle?.addEventListener('click', () => (drawer?.hidden ? openDrawer() : closeDrawer()));
menuClose?.addEventListener('click', () => closeDrawer(true));
drawerBackdrop?.addEventListener('click', () => closeDrawer(true));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer && !drawer.hidden) closeDrawer(true);
});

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
  const linkBySection = Object.fromEntries(navLinks.map((l) => [l.dataset.nav, l]));
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) => l.classList.remove('is-active'));
        linkBySection[entry.target.id]?.classList.add('is-active');
      });
    },
    { rootMargin: '-30% 0px -60% 0px' },
  );
  NAVIGATION.forEach(({ id }) => {
    const sec = document.getElementById(id);
    if (sec) sectionObserver.observe(sec);
  });
}

/* ==========================================================================
   Copy Email (Hero + Contact CTA)
   ========================================================================== */

let copyTimer = 0;

async function copyEmailAddress(triggerBtn) {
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

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.classList.remove('is-copied');
    const lbl = btn.querySelector('[data-copy-label]');
    if (lbl) lbl.textContent = SECTIONS.contact.primaryCtaLabel;
  });

  triggerBtn.classList.add('is-copied');
  const label = triggerBtn.querySelector('[data-copy-label]');
  if (label) label.textContent = SECTIONS.contact.copiedBtnLabel;
  announce(`Copied ${email} to clipboard.`);

  window.clearTimeout(copyTimer);
  copyTimer = window.setTimeout(() => {
    triggerBtn.classList.remove('is-copied');
    if (label) label.textContent = SECTIONS.contact.primaryCtaLabel;
  }, 2400);
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-copy-email]');
  if (btn) copyEmailAddress(btn);
});
