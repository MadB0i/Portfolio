import {
  PROFILE,
  SITE_META,
  NAVIGATION,
  HERO,
  HERO_PROOFS,
  SECTIONS,
  CONTACT_CHANNELS,
  FOOTER,
  PROJECT_CATEGORIES,
  FEATURED_PROJECTS,
  ADDITIONAL_PROJECTS,
  SKILL_CATEGORIES,
  EXPERIENCE,
  EDUCATION,
  RESEARCH_PAPERS,
} from '../data/portfolio.js';
import {
  renderCatSVG,
  CAT_PRESENTER_NOTES,
  CAT_HERO_QUOTE,
  PAW_PRINT_SVG,
} from './cat.js';

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const PROJECT_THEMES = {
  'offline-security-llms': { name: 'emerald', color: '#059669' },
  shipsafe: { name: 'rose', color: '#E11D48', safeName: 'emerald', safeColor: '#059669' },
  kavach: { name: 'indigo', color: '#4F46E5' },
  axomquest: { name: 'amber', color: '#EA580C' },
  astrotrust: { name: 'violet', color: '#7C3AED' },
  cure: { name: 'cyan', color: '#0284C7' },
};

const BENTO_THEMES = ['tile-emerald', 'tile-indigo', 'tile-amber', 'tile-violet'];
const SKILL_THEMES = ['skill-emerald', 'skill-indigo', 'skill-amber'];

const EXPAND_ICON = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M10 2h4v4M6 14H2v-4M14 2l-4.5 4.5M2 14l4.5-4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CLOSE_ICON = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke-linecap="round"/></svg>`;
const MENU_ICON = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2.5 5.5h13M2.5 12.5h13" stroke-linecap="round"/></svg>`;

const MARQUEE_STACK = [
  'RUST',
  'PYTHON',
  'TYPESCRIPT',
  'FLUTTER',
  'TAURI',
  'QLORA',
  'GGUF',
  'OLLAMA',
  'FIREBASE',
  'REACT',
  'VS CODE API',
  'GITHUB ACTIONS',
];

export const GUARDRAIL_FEED_STATES = [
  { signal: 'AWS_SECRET_KEY', action: 'REDACTED', tone: 'warn' },
  { signal: 'PROMPT_INJECTION', action: 'BLOCKED', tone: 'danger' },
  { signal: 'UNSAFE_SHELL_CMD', action: 'DENIED', tone: 'danger' },
  { signal: 'LOCAL_GGUF_INFERENCE', action: '0ms CLOUD', tone: 'emerald' },
];

function renderHeroHeadline(text) {
  const target = 'secure AI systems';
  const idx = text.toLowerCase().indexOf(target.toLowerCase());
  if (idx === -1) return esc(text);
  return `${esc(text.slice(0, idx))}<span class="headline-mark">${esc(text.slice(idx, idx + target.length))}</span>${esc(text.slice(idx + target.length))}`;
}

function renderActionLinks(links) {
  if (!links?.length) return '';
  return links
    .map(
      (link) => `
      <a
        href="${esc(link.url)}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-sm ${link.primary ? 'btn-accent' : 'btn-ghost'}"
      >
        ${esc(link.label)} <span aria-hidden="true">↗</span>
      </a>`,
    )
    .join('');
}

function renderLlmShowcase(proj) {
  const b = proj.benchmark;
  const hfShot = proj.screenshots[0];
  const total = b.exactTotal || b.models.reduce((acc, m) => acc + m.downloads, 0);
  const domains = Array.from({ length: b.domainsTotal }, (_, i) => i + 1);
  const firstFeed = GUARDRAIL_FEED_STATES[0];

  return `
    <div class="stage-backdrop" data-theme="emerald">
      <div class="frame-shell frame-llm" data-exhibit="${esc(proj.id)}">
        <div class="frame-bar">
          <div class="chrome-left">
            <span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <div class="seg-control" role="tablist" aria-label="Offline Security LLMs views">
              <button
                type="button"
                role="tab"
                class="seg-btn"
                id="tab-${esc(proj.id)}-0"
                tabindex="0"
                aria-selected="true"
                aria-controls="panel-${esc(proj.id)}-0"
                data-exhibit-tab="0"
              >
                HF Model Card
              </button>
              <button
                type="button"
                role="tab"
                class="seg-btn"
                id="tab-${esc(proj.id)}-1"
                tabindex="-1"
                aria-selected="false"
                aria-controls="panel-${esc(proj.id)}-1"
                data-exhibit-tab="1"
              >
                Benchmark &amp; CLI
              </button>
            </div>
          </div>
          <button
            type="button"
            class="zoom-btn"
            data-zoom-project="${esc(proj.id)}"
            data-zoom-index="0"
            aria-label="Zoom Hugging Face model card"
          >
            ${EXPAND_ICON} <span>Zoom</span>
          </button>
        </div>

        <div class="llm-stage">
          <div
            class="frame-panel"
            id="panel-${esc(proj.id)}-0"
            role="tabpanel"
            aria-labelledby="tab-${esc(proj.id)}-0"
            data-exhibit-panel="0"
          >
            <button
              type="button"
              class="media-trigger desktop-canvas is-paper"
              data-zoom-project="${esc(proj.id)}"
              data-zoom-index="0"
              aria-label="Inspect ${esc(proj.name)} Hugging Face model card full size"
            >
              <img
                src="${hfShot.src}"
                width="${hfShot.width}"
                height="${hfShot.height}"
                alt="${esc(hfShot.caption)}"
                loading="lazy"
                decoding="async"
              />
            </button>
          </div>

          <div
            class="frame-panel"
            id="panel-${esc(proj.id)}-1"
            role="tabpanel"
            aria-labelledby="tab-${esc(proj.id)}-1"
            hidden
            data-exhibit-panel="1"
          >
            <div class="dark-bench" data-benchmark-panel>
              <div class="guardrail-feed" data-guardrail-feed data-tone="${esc(firstFeed.tone)}" aria-live="off">
                <span class="feed-dot" aria-hidden="true"></span>
                <span class="feed-kicker">GUARDRAIL</span>
                <span class="feed-text" data-feed-text>
                  <span class="feed-signal">${esc(firstFeed.signal)}</span>
                  <span aria-hidden="true">→</span>
                  <span class="feed-action">${esc(firstFeed.action)}</span>
                </span>
              </div>

              <div class="bench-split">
                <div class="bench-stat">
                  <span class="gain-value">${esc(b.gainLabel)}</span>
                  <span class="gain-note">vs. base model · 40-case AppSec eval</span>
                </div>
                <div class="cli-pill">
                  <span class="cli-prompt">$</span> ollama run mahoraga-4b-sec
                </div>
              </div>

              <div class="bar-compare" role="img" aria-label="Distilled model beat base model by ${esc(b.gainLabel)} on the ${esc(b.evalLabel)}">
                <div class="bar-row">
                  <span class="bar-label">Base</span>
                  <span class="bar-track"><span class="bar-fill bar-fill-base" style="--target-scale: 0.62"></span></span>
                  <span class="bar-val">Baseline</span>
                </div>
                <div class="bar-row">
                  <span class="bar-label">Distilled</span>
                  <span class="bar-track">
                    <span class="bar-fill bar-fill-base" style="--target-scale: 0.62"></span>
                    <span class="bar-fill bar-fill-delta" style="left: 62%; width: 24%; --target-scale: 1"></span>
                  </span>
                  <span class="bar-val is-neon">${esc(b.gainLabel)}</span>
                </div>
              </div>

              <div class="domain-row">
                <span class="mono-dark-label">7/7 Domains Won</span>
                <div class="domain-grid" role="img" aria-label="7 of 7 security domains won">
                  ${domains.map((n) => `<span class="domain-cell">D${n}</span>`).join('')}
                </div>
              </div>

              <div class="split-list">
                ${b.models
                  .map((m) => {
                    const pct = total > 0 ? Math.round((m.downloads / total) * 1000) / 10 : 0;
                    return `
                    <div class="split-item">
                      <div class="split-top">
                        <span class="split-name">${esc(m.name)}</span>
                        <span class="split-num">${esc(m.downloadsLabel)} <span class="split-pct">(${pct}%)</span></span>
                      </div>
                      <span class="bar-track is-slim"><span class="bar-fill bar-fill-neon" style="width: ${pct}%; --target-scale: 1"></span></span>
                    </div>`;
                  })
                  .join('')}
              </div>
            </div>
          </div>
        </div>

        <p class="frame-caption" data-exhibit-caption>${esc(hfShot.caption)}</p>
      </div>
    </div>`;
}

function renderIdeToggleFrame(proj) {
  const firstShot = proj.screenshots[0];
  return `
    <div class="stage-backdrop" data-theme="rose" data-ide-stage>
      <div class="frame-shell frame-ide" data-exhibit="${esc(proj.id)}" data-ide-state="danger">
        <div class="frame-bar">
          <div class="seg-control" role="tablist" aria-label="${esc(proj.name)} scan states">
            ${proj.screenshots
              .map(
                (shot, idx) => `
                <button
                  type="button"
                  role="tab"
                  class="seg-btn"
                  id="tab-${esc(proj.id)}-${idx}"
                  tabindex="${idx === 0 ? '0' : '-1'}"
                  aria-selected="${idx === 0 ? 'true' : 'false'}"
                  aria-controls="panel-${esc(proj.id)}-${idx}"
                  data-exhibit-tab="${idx}"
                >
                  ${esc(shot.label)}
                </button>`,
              )
              .join('')}
          </div>
          <button
            type="button"
            class="zoom-btn"
            data-zoom-project="${esc(proj.id)}"
            aria-label="Zoom ${esc(proj.name)} screenshot"
          >
            ${EXPAND_ICON} <span>Zoom</span>
          </button>
        </div>
        <div class="ide-body">
          ${proj.screenshots
            .map(
              (shot, idx) => `
              <div
                class="frame-panel"
                id="panel-${esc(proj.id)}-${idx}"
                role="tabpanel"
                aria-labelledby="tab-${esc(proj.id)}-${idx}"
                ${idx !== 0 ? 'hidden' : ''}
                data-exhibit-panel="${idx}"
              >
                <button
                  type="button"
                  class="media-trigger ide-canvas"
                  data-zoom-project="${esc(proj.id)}"
                  data-zoom-index="${idx}"
                  aria-label="Inspect ${esc(proj.name)} ${esc(shot.label)} full size"
                >
                  <img
                    src="${shot.src}"
                    width="${shot.width}"
                    height="${shot.height}"
                    alt="${esc(`${proj.name} — ${shot.label}: ${shot.caption}`)}"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </div>`,
            )
            .join('')}
        </div>
        <p class="frame-caption" data-exhibit-caption>${esc(firstShot.caption)}</p>
      </div>
    </div>`;
}

function renderMobileDualFrame(proj) {
  return `
    <div class="stage-backdrop" data-theme="amber">
      <div class="frame-shell frame-mobile-dual" data-exhibit="${esc(proj.id)}">
        <div class="frame-bar">
          <span class="mono-label">${esc(proj.screenshots.map((s) => s.label).join(' · '))}</span>
          <button
            type="button"
            class="zoom-btn"
            data-zoom-project="${esc(proj.id)}"
            data-zoom-index="0"
            aria-label="Inspect ${esc(proj.name)} screenshots"
          >
            ${EXPAND_ICON} <span>Zoom</span>
          </button>
        </div>
        <div class="phone-pair">
          ${proj.screenshots
            .map(
              (shot, idx) => `
              <figure class="phone-unit phone-unit-${idx}">
                <button
                  type="button"
                  class="phone-bezel media-trigger"
                  data-zoom-project="${esc(proj.id)}"
                  data-zoom-index="${idx}"
                  aria-label="Inspect ${esc(proj.name)} ${esc(shot.label)} full size"
                >
                  <span class="phone-notch" aria-hidden="true"></span>
                  <img
                    src="${shot.src}"
                    width="${shot.width}"
                    height="${shot.height}"
                    alt="${esc(`${proj.name} — ${shot.label}: ${shot.caption}`)}"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption class="phone-label">${esc(shot.label)}</figcaption>
              </figure>`,
            )
            .join('')}
        </div>
      </div>
    </div>`;
}

function renderDesktopTabsFrame(proj) {
  const firstShot = proj.screenshots[0];
  const theme = PROJECT_THEMES[proj.id]?.name || 'indigo';
  return `
    <div class="stage-backdrop" data-theme="${esc(theme)}">
      <div class="frame-shell frame-desktop" data-exhibit="${esc(proj.id)}">
        <div class="frame-bar">
          <div class="chrome-left">
            <span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <div class="seg-control" role="tablist" aria-label="${esc(proj.name)} views">
              ${proj.screenshots
                .map(
                  (shot, idx) => `
                  <button
                    type="button"
                    role="tab"
                    class="seg-btn"
                    id="tab-${esc(proj.id)}-${idx}"
                    tabindex="${idx === 0 ? '0' : '-1'}"
                    aria-selected="${idx === 0 ? 'true' : 'false'}"
                    aria-controls="panel-${esc(proj.id)}-${idx}"
                    data-exhibit-tab="${idx}"
                  >
                    ${esc(shot.label)}
                  </button>`,
                )
                .join('')}
            </div>
          </div>
          <button
            type="button"
            class="zoom-btn"
            data-zoom-project="${esc(proj.id)}"
            aria-label="Zoom ${esc(proj.name)} screenshot"
          >
            ${EXPAND_ICON} <span>Zoom</span>
          </button>
        </div>
        <div class="desktop-stage">
          ${proj.screenshots
            .map(
              (shot, idx) => `
              <div
                class="frame-panel"
                id="panel-${esc(proj.id)}-${idx}"
                role="tabpanel"
                aria-labelledby="tab-${esc(proj.id)}-${idx}"
                ${idx !== 0 ? 'hidden' : ''}
                data-exhibit-panel="${idx}"
              >
                <button
                  type="button"
                  class="media-trigger desktop-canvas ${shot.frame === 'paper' ? 'is-paper' : ''}"
                  data-zoom-project="${esc(proj.id)}"
                  data-zoom-index="${idx}"
                  aria-label="Inspect ${esc(proj.name)} ${esc(shot.label)} full size"
                >
                  <img
                    src="${shot.src}"
                    width="${shot.width}"
                    height="${shot.height}"
                    alt="${esc(`${proj.name} — ${shot.label}: ${shot.caption}`)}"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </div>`,
            )
            .join('')}
        </div>
        <p class="frame-caption" data-exhibit-caption>${esc(firstShot.caption)}</p>
      </div>
    </div>`;
}

function renderProjectVisual(proj) {
  if (proj.visualType === 'benchmark-panel') return renderLlmShowcase(proj);
  if (proj.visualType === 'ide-toggle') return renderIdeToggleFrame(proj);
  if (proj.visualType === 'mobile-dual') return renderMobileDualFrame(proj);
  return renderDesktopTabsFrame(proj);
}

export function renderChrome() {
  document.title = SITE_META.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', SITE_META.description);

  const header = document.getElementById('site-header');
  if (header) {
    header.innerHTML = `
      <div class="scroll-progress" id="scroll-progress" aria-hidden="true"></div>
      <div class="container header-inner">
        <a href="#top" data-scroll class="brand">
          <img src="./cat-avatar.png" width="32" height="32" alt="" class="brand-avatar" />
          <span class="brand-name">${esc(PROFILE.name)}</span>
        </a>

        <nav class="nav-center" aria-label="Primary">
          ${NAVIGATION.map(
            (item) => `<a href="${esc(item.href)}" data-scroll class="nav-link" data-nav="${esc(item.id)}">${esc(item.label)}</a>`,
          ).join('')}
        </nav>

        <div class="header-right">
          <a
            href="${esc(PROFILE.resumeUrl)}"
            download="${esc(PROFILE.resumeFilename)}"
            class="btn btn-sm btn-secondary header-resume"
          >
            Resume PDF <span aria-hidden="true">↓</span>
          </a>
          <button
            type="button"
            id="menu-toggle"
            class="icon-btn menu-btn"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-drawer"
          >
            ${MENU_ICON}
          </button>
        </div>
      </div>`;
  }

  const drawerPanel = document.getElementById('mobile-drawer-panel');
  if (drawerPanel) {
    drawerPanel.innerHTML = `
      <div class="drawer-head">
        <span class="mono-label">Navigation</span>
        <button type="button" id="menu-close" class="icon-btn" aria-label="Close navigation menu">
          ${CLOSE_ICON}
        </button>
      </div>
      <nav class="drawer-nav" aria-label="Mobile">
        ${NAVIGATION.map(
          (item) => `<a href="${esc(item.href)}" data-scroll class="drawer-link">${esc(item.label)}</a>`,
        ).join('')}
      </nav>
      <div class="drawer-foot">
        <a
          href="${esc(PROFILE.resumeUrl)}"
          download="${esc(PROFILE.resumeFilename)}"
          class="btn btn-primary w-full"
        >
          Resume PDF <span aria-hidden="true">↓</span>
        </a>
        <div class="drawer-sublinks">
          <a href="${esc(PROFILE.github)}" target="_blank" rel="noopener noreferrer" class="text-link">GitHub ↗</a>
          <a href="${esc(PROFILE.huggingface)}" target="_blank" rel="noopener noreferrer" class="text-link">Hugging Face ↗</a>
          <a href="${esc(PROFILE.orcid)}" target="_blank" rel="noopener noreferrer" class="text-link">ORCID ↗</a>
        </div>
      </div>`;
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.innerHTML = `
      <div class="container footer-shell">
        <div class="footer-wordmark-stage">
          <div class="footer-cat-perch">
            ${renderCatSVG({ mood: 'sleep', variant: 'sleep', id: 'footer' })}
          </div>
          <p class="footer-wordmark" aria-hidden="true">RUPJYOTI TALUKDAR</p>
        </div>
        <div class="footer-bottom">
          <p class="footer-copy">© ${new Date().getFullYear()} · Built solo in Assam · Cat on guard duty</p>
          <div class="footer-links">
            ${FOOTER.links
              .map((link) =>
                link.scroll
                  ? `<a href="${esc(link.href)}" data-scroll class="text-link">${esc(link.label)}</a>`
                  : `<a href="${esc(link.href)}" target="_blank" rel="noopener noreferrer" class="text-link">${esc(link.label)}</a>`,
              )
              .join('')}
          </div>
        </div>
      </div>`;
  }
}

export function renderHero() {
  const hero = document.getElementById('top');
  if (!hero) return;

  hero.innerHTML = `
    <div class="pastel-mesh" aria-hidden="true">
      <span class="mesh-blob mesh-coral"></span>
      <span class="mesh-blob mesh-mint"></span>
      <span class="mesh-blob mesh-indigo"></span>
    </div>
    <div class="hero-dots" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div class="hero-left">
        <div class="hero-badge-row">
          <span class="status-pill">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${esc(PROFILE.availability)}</span>
          </span>
          <span class="location-chip">${esc(PROFILE.location)}</span>
        </div>

        <h1 class="hero-title">${renderHeroHeadline(HERO.headline)}</h1>
        <p class="hero-bio">${esc(HERO.supporting)}</p>

        <div class="hero-actions">
          <a href="${esc(HERO.primaryCta.href)}" data-scroll class="btn btn-primary">
            Explore Projects <span aria-hidden="true">↓</span>
          </a>
          <a
            href="${esc(PROFILE.resumeUrl)}"
            download="${esc(PROFILE.resumeFilename)}"
            class="btn btn-secondary"
          >
            Resume PDF <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div class="hero-links">
          ${HERO.links
            .map(
              (link) => `<a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer" class="text-link">${esc(link.label)} ↗</a>`,
            )
            .join('')}
          <button type="button" class="text-link text-link-btn" data-copy-email>
            <span data-copy-label>Copy Email</span>
          </button>
        </div>
      </div>

      <div class="hero-stage">
        <div class="cat-stage-top">
          <div class="speech-bubble hero-bubble" data-bubble="hero" role="status">
            <span>${esc(CAT_HERO_QUOTE)}</span>
          </div>
          <div class="hero-cat-mount">
            ${renderCatSVG({ mood: 'welcome', id: 'hero' })}
          </div>
        </div>

        <dl class="proof-bento" id="proof-bento" aria-label="Proof-of-work metrics">
          ${HERO_PROOFS.map(
            (item, idx) => `
            <div class="bento-tile ${BENTO_THEMES[idx] || ''}">
              <dd class="bento-value" data-count-target="${esc(item.value)}">${esc(item.value)}</dd>
              <dt class="bento-label">${esc(item.label)}</dt>
              <dd class="bento-detail">${esc(item.detail)}</dd>
            </div>`,
          ).join('')}
        </dl>
      </div>
    </div>`;
}

export function renderMarquee() {
  const mount = document.getElementById('tech-marquee');
  if (!mount) return;
  const itemsHtml = MARQUEE_STACK.map(
    (item) => `<span class="marquee-item"><span class="marquee-dot" aria-hidden="true"></span>${esc(item)}</span>`,
  ).join('');

  mount.innerHTML = `
    <div class="marquee-viewport">
      <div class="marquee-track">
        <div class="marquee-group">${itemsHtml}</div>
        <div class="marquee-group" aria-hidden="true">${itemsHtml}</div>
      </div>
    </div>`;
}

export function renderWork() {
  const section = document.getElementById('work');
  if (!section) return;
  const firstId = FEATURED_PROJECTS[0].id;
  const firstNote = CAT_PRESENTER_NOTES[firstId];
  const firstTheme = PROJECT_THEMES[firstId]?.name || 'emerald';

  section.innerHTML = `
    <div class="container">
      <div class="section-head">
        <div>
          <p class="section-kicker">${esc(SECTIONS.work.kicker)}</p>
          <h2 class="section-title" id="work-heading">${esc(SECTIONS.work.title)}</h2>
          <p class="section-subtitle">${esc(SECTIONS.work.subtitle)}</p>
        </div>
        <div class="filter-bar" role="group" aria-label="Filter projects by category">
          ${PROJECT_CATEGORIES.map((cat, idx) => {
            const count =
              cat.id === 'all'
                ? FEATURED_PROJECTS.length
                : FEATURED_PROJECTS.filter((p) => p.category === cat.id).length;
            return `
              <button
                type="button"
                class="filter-pill ${idx === 0 ? 'is-active' : ''}"
                aria-pressed="${idx === 0 ? 'true' : 'false'}"
                data-filter="${esc(cat.id)}"
              >
                ${cat.id === 'all' ? `${esc(cat.label)} (${count})` : esc(cat.label)}
              </button>`;
          }).join('')}
        </div>
      </div>
    </div>

    <div class="deck-runway" id="deck-runway">
      <div class="deck-sticky" id="deck-sticky">
        <div class="container deck-inner">
          <div class="deck-toolbar">
            <div class="slide-pills" role="tablist" aria-label="Project slides">
              ${FEATURED_PROJECTS.map((proj, idx) => {
                const note = CAT_PRESENTER_NOTES[proj.id];
                const t = PROJECT_THEMES[proj.id]?.name || 'emerald';
                return `
                  <button
                    type="button"
                    role="tab"
                    class="slide-pill ${idx === 0 ? 'is-active' : ''}"
                    aria-selected="${idx === 0 ? 'true' : 'false'}"
                    data-slide-go="${esc(proj.id)}"
                    data-category="${esc(proj.category)}"
                    data-theme="${esc(t)}"
                  >
                    ${esc(note?.pillLabel || `${proj.index} ${proj.name}`)}
                  </button>`;
              }).join('')}
            </div>

            <div class="deck-nav-controls">
              <span class="slide-counter" id="slide-counter">01 / 06</span>
              <button type="button" class="icon-btn deck-arrow" id="deck-prev" aria-label="Previous project slide">←</button>
              <button type="button" class="icon-btn deck-arrow" id="deck-next" aria-label="Next project slide">→</button>
            </div>
          </div>

          <div class="deck-presenter" id="deck-presenter" data-theme="${esc(firstTheme)}" aria-live="polite">
            <div class="speech-bubble presenter-bubble" data-bubble="deck" id="deck-bubble">
              <span id="deck-cat-quote">${esc(firstNote.quote)}</span>
            </div>
            <div class="presenter-cat-mount" id="presenter-cat-mount">
              ${renderCatSVG({ mood: firstNote.mood, id: 'deck' })}
            </div>
          </div>

          <div class="deck-stage" id="deck-stage" data-dir="forward" role="region" aria-label="Featured project slides">
            ${FEATURED_PROJECTS.map((proj, idx) => {
              const t = PROJECT_THEMES[proj.id]?.name || 'emerald';
              return `
              <article
                class="deck-slide ${idx === 0 ? 'is-active' : ''}"
                id="project-${esc(proj.id)}"
                data-project-id="${esc(proj.id)}"
                data-category="${esc(proj.category)}"
                data-theme="${esc(t)}"
                data-state="${idx === 0 ? 'active' : 'next'}"
              >
                <div class="slide-card">
                  <div class="slide-accent-bar" aria-hidden="true"></div>
                  <div class="slide-info">
                    <div class="project-meta">
                      <span class="slide-idx-pill">${esc(proj.index)} / 0${FEATURED_PROJECTS.length}</span>
                      <span class="studio-badge">${esc(proj.period)}</span>
                      <span class="status-stamp" data-status-pill="${esc(proj.id)}">${esc(proj.status)}</span>
                    </div>

                    <h3 class="slide-title">${esc(proj.name)}</h3>
                    <p class="project-sub">${esc(proj.subtitle)}</p>
                    <p class="project-summary">${esc(proj.solution)}</p>

                    <ul class="impact-list">
                      ${proj.achievements.slice(0, 3).map((a) => `<li>${esc(a)}</li>`).join('')}
                    </ul>

                    <div class="tag-row" aria-label="Technologies used">
                      ${proj.technologies.map((tech) => `<span class="tech-tag">${esc(tech)}</span>`).join('')}
                    </div>

                    <div class="project-links">
                      ${renderActionLinks(proj.links)}
                    </div>
                  </div>

                  <div class="slide-visual">
                    ${renderProjectVisual(proj)}
                  </div>
                </div>
              </article>`;
            }).join('')}
          </div>

          <div class="mobile-dots" id="mobile-dots" aria-label="Slide position"></div>
        </div>
      </div>
    </div>

    <div class="container also-built-wrap">
      <div class="also-built">
        <div class="also-built-head">
          <h3 class="mono-label also-built-title">${esc(SECTIONS.work.alsoBuiltTitle)}</h3>
        </div>
        <div class="also-built-list">
          ${ADDITIONAL_PROJECTS.map(
            (proj, i) => `
            <article class="also-row ${i === 0 ? 'also-cyan' : 'also-amber'}" id="project-${esc(proj.id)}">
              <div class="also-main">
                <div class="also-title-line">
                  <span class="also-dot" aria-hidden="true"></span>
                  <h4 class="also-name">${esc(proj.name)}</h4>
                  <span class="studio-badge">${esc(proj.period)}</span>
                </div>
                <p class="also-desc">${esc(proj.subtitle)} — ${esc(proj.summary)}</p>
                <div class="tag-row is-compact">
                  ${proj.technologies.map((t) => `<span class="tech-tag">${esc(t)}</span>`).join('')}
                </div>
              </div>
              <div class="also-actions">
                ${
                  proj.screenshot
                    ? `<button
                        type="button"
                        class="btn btn-secondary btn-sm"
                        data-zoom-additional="${esc(proj.id)}"
                        aria-label="Inspect ${esc(proj.name)} screenshot"
                      >
                        ${EXPAND_ICON} <span>Screenshot</span>
                      </button>`
                    : ''
                }
                ${
                  proj.links?.length
                    ? proj.links
                        .map(
                          (link) => `
                          <a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                            ${esc(link.label)} ↗
                          </a>`,
                        )
                        .join('')
                    : `<span class="studio-badge">${esc(proj.availabilityNote)}</span>`
                }
              </div>
            </article>`,
          ).join('')}
        </div>
      </div>
    </div>`;
}

export function renderResearch() {
  const section = document.getElementById('research');
  if (!section) return;

  section.innerHTML = `
    <div class="container">
      <div class="section-head reveal">
        <div>
          <p class="section-kicker">${esc(SECTIONS.research.kicker)}</p>
          <h2 class="section-title" id="research-heading">${esc(SECTIONS.research.title)}</h2>
          <p class="section-subtitle">${esc(SECTIONS.research.subtitle)}</p>
        </div>
      </div>

      <div class="research-grid">
        ${RESEARCH_PAPERS.map((paper, idx) => {
          const theme = idx === 0 ? 'indigo' : 'violet';
          return `
          <article class="studio-card research-card reveal" data-theme="${theme}">
            <div class="research-head-wash">
              <div class="project-meta">
                <span class="slide-idx-pill">${esc(paper.index)}</span>
                <span class="studio-badge">${esc(paper.year)}</span>
                <span class="status-stamp">DOI ${esc(paper.doi)}</span>
              </div>
              <h3 class="research-title">${esc(paper.title)}</h3>
            </div>

            <div class="research-body">
              <p class="research-summary">${esc(paper.summary)}</p>
              <p class="research-highlight"><strong>Key result:</strong> ${esc(paper.highlight)}</p>
              <p class="research-note"><strong>Scope:</strong> ${esc(paper.limitation)}</p>

              ${
                paper.chart
                  ? `<button
                      type="button"
                      class="chart-thumb media-trigger"
                      data-zoom-chart="${esc(paper.index)}"
                      aria-label="Inspect ${esc(paper.index)} evaluation figure"
                    >
                      <img
                        src="${paper.chart.src}"
                        width="${paper.chart.width}"
                        height="${paper.chart.height}"
                        alt="${esc(paper.chart.alt)}"
                        loading="lazy"
                        decoding="async"
                      />
                      <span class="chart-thumb-label">${EXPAND_ICON} Inspect figure</span>
                    </button>`
                  : ''
              }

              <div class="project-links">
                <a href="${esc(paper.doiUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-sm">
                  Zenodo Paper ↗
                </a>
                ${
                  paper.artifactDoiUrl
                    ? `<a href="${esc(paper.artifactDoiUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                        Artifact DOI ↗
                      </a>`
                    : ''
                }
                <a href="${esc(paper.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                  Code &amp; Data ↗
                </a>
                ${
                  paper.modelUrl
                    ? `<a href="${esc(paper.modelUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                        HF Model ↗
                      </a>`
                    : ''
                }
                ${
                  paper.datasetUrl
                    ? `<a href="${esc(paper.datasetUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                        HF Dataset ↗
                      </a>`
                    : ''
                }
              </div>
            </div>
          </article>`;
        }).join('')}
      </div>
    </div>`;
}

export function renderExperienceAndEducation() {
  const section = document.getElementById('experience');
  if (!section) return;

  section.innerHTML = `
    <div class="container">
      <div class="section-head reveal">
        <div>
          <p class="section-kicker">${esc(SECTIONS.experience.kicker)}</p>
          <h2 class="section-title" id="experience-heading">${esc(SECTIONS.experience.title)}</h2>
          <p class="section-subtitle">${esc(SECTIONS.experience.subtitle)}</p>
        </div>
      </div>

      <div class="ledger-grid">
        <div class="studio-card ledger-card reveal" data-theme="emerald">
          <div class="ledger-head-wash">
            <h3 class="mono-label col-title">${esc(SECTIONS.experience.experienceHeading)}</h3>
          </div>
          <div class="ledger-list">
            ${EXPERIENCE.map(
              (item) => `
              <article class="ledger-item">
                <div class="ledger-top">
                  <h4 class="ledger-role">${esc(item.role)}</h4>
                  <span class="mono-date">${esc(item.period)}</span>
                </div>
                <p class="ledger-org">${esc(item.employment)} · ${esc(item.location)}</p>
                <p class="ledger-desc">${esc(item.description)}</p>
              </article>`,
            ).join('')}
          </div>
        </div>

        <div class="studio-card ledger-card reveal" data-theme="indigo">
          <div class="ledger-head-wash">
            <h3 class="mono-label col-title">${esc(SECTIONS.experience.educationHeading)}</h3>
          </div>
          <div class="ledger-list">
            ${EDUCATION.map(
              (edu) => `
              <article class="ledger-item">
                <div class="ledger-top">
                  <h4 class="ledger-role">${esc(edu.degree)}</h4>
                  <span class="mono-date">${esc(edu.year)}</span>
                </div>
                <p class="ledger-org">${esc(edu.institution)}</p>
              </article>`,
            ).join('')}
          </div>
        </div>
      </div>
    </div>`;
}

export function renderSkills() {
  const section = document.getElementById('skills');
  if (!section) return;

  section.innerHTML = `
    <div class="container">
      <div class="section-head reveal">
        <div>
          <p class="section-kicker">${esc(SECTIONS.skills.kicker)}</p>
          <h2 class="section-title" id="skills-heading">${esc(SECTIONS.skills.title)}</h2>
          <p class="section-subtitle">${esc(SECTIONS.skills.subtitle)}</p>
        </div>
      </div>

      <div class="skills-grid">
        ${SKILL_CATEGORIES.map(
          (cat, idx) => `
          <div class="studio-card skill-card ${SKILL_THEMES[idx] || ''} reveal" style="--reveal-delay: ${idx * 65}ms">
            <div class="skill-card-head">
              <span class="skill-dot" aria-hidden="true"></span>
              <span class="mono-index">${esc(cat.index)}</span>
              <h3 class="skill-title">${esc(cat.category)}</h3>
            </div>
            <div class="tag-row skill-tags">
              ${cat.items.map((item) => `<span class="skill-pill">${esc(item)}</span>`).join('')}
            </div>
          </div>`,
        ).join('')}
      </div>
    </div>`;
}

export function renderContact() {
  const section = document.getElementById('contact');
  if (!section) return;

  const profileChannels = CONTACT_CHANNELS.filter((c) => !c.download && c.label !== 'Email');

  section.innerHTML = `
    <div class="pastel-mesh mesh-contact" aria-hidden="true">
      <span class="mesh-blob mesh-coral-sm"></span>
      <span class="mesh-blob mesh-mint-sm"></span>
      <span class="mesh-blob mesh-indigo-sm"></span>
    </div>
    <div class="container">
      <div class="contact-card reveal" id="contact-finale-card">
        <div class="paw-stamp" id="paw-stamp" aria-hidden="true">
          <div class="stamp-ring">
            ${PAW_PRINT_SVG}
            <span class="stamp-top">APPROVED</span>
            <span class="stamp-bottom">HIRE MADB0I</span>
          </div>
        </div>
        <div class="stamp-burst" id="stamp-burst" aria-hidden="true"></div>

        <div class="contact-cat-corner">
          <div class="speech-bubble contact-bubble" data-bubble="contact">
            <span id="contact-cat-quote">Click me to purr — or stamp the card!</span>
          </div>
          ${renderCatSVG({ mood: 'welcome', id: 'contact' })}
        </div>

        <div class="contact-main">
          <p class="section-kicker">${esc(SECTIONS.contact.kicker)}</p>
          <h2 class="contact-title" id="contact-heading">Liked what you saw? Let's build.</h2>
          <p class="contact-copy">${esc(SECTIONS.contact.copy)}</p>

          <div class="contact-actions">
            <button type="button" class="btn btn-primary" id="paw-stamp-btn" aria-pressed="false">
              ${PAW_PRINT_SVG} <span id="paw-stamp-label">Drop a Paw Stamp</span>
            </button>
            <button type="button" class="btn btn-secondary" data-copy-email>
              <span data-copy-label>${esc(SECTIONS.contact.primaryCtaLabel)}</span>
            </button>
            <a
              href="${esc(PROFILE.resumeUrl)}"
              download="${esc(PROFILE.resumeFilename)}"
              class="btn btn-ghost"
            >
              ${esc(SECTIONS.contact.resumeCtaLabel)} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div class="contact-links">
          <a href="mailto:${esc(PROFILE.email)}" class="channel-item">
            <span class="mono-label">Email</span>
            <span class="channel-val">${esc(PROFILE.email)}</span>
            <span class="channel-arrow" aria-hidden="true">↗</span>
          </a>
          ${profileChannels
            .map(
              (ch) => `
              <a href="${esc(ch.href)}" target="_blank" rel="noopener noreferrer" class="channel-item">
                <span class="mono-label">${esc(ch.label)}</span>
                <span class="channel-val">${esc(ch.value)}</span>
                <span class="channel-arrow" aria-hidden="true">↗</span>
              </a>`,
            )
            .join('')}
        </div>
      </div>
    </div>`;
}
