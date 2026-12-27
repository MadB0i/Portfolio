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

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const EXPAND_ICON = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 2h4v4M6 14H2v-4M14 2l-4.5 4.5M2 14l4.5-4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CLOSE_ICON = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke-linecap="round"/></svg>`;
const MENU_ICON = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 5.5h13M2.5 12.5h13" stroke-linecap="round"/></svg>`;

const MARQUEE_STACK = [
  'Rust',
  'Python',
  'TypeScript',
  'Flutter',
  'Tauri',
  'React',
  'QLoRA',
  'GGUF',
  'Ollama',
  'Firebase',
  'VS Code API',
  'GitHub Actions',
];

export const GUARDRAIL_FEED_STATES = [
  { signal: 'AWS_SECRET_KEY', action: 'REDACTED', tone: 'warn' },
  { signal: 'PROMPT_INJECTION', action: 'BLOCKED', tone: 'danger' },
  { signal: 'UNSAFE_SHELL_CMD', action: 'DENIED', tone: 'danger' },
  { signal: 'LOCAL_GGUF_INFERENCE', action: '0ms CLOUD', tone: 'accent' },
];

function renderHeroHeadline(text) {
  const target = 'secure AI systems';
  const idx = text.toLowerCase().indexOf(target.toLowerCase());
  if (idx === -1) return esc(text);
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + target.length);
  const after = text.slice(idx + target.length);
  return `${esc(before)}<span class="gradient-text">${esc(match)}</span>${esc(after)}`;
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
        class="btn ${link.primary ? 'btn-primary' : 'btn-ghost'}"
      >
        ${esc(link.label)} <span aria-hidden="true">↗</span>
      </a>`,
    )
    .join('');
}

function renderBenchmarkPanel(proj) {
  const b = proj.benchmark;
  if (!b) return '';
  const total = b.exactTotal || b.models.reduce((acc, m) => acc + m.downloads, 0);
  const domains = Array.from({ length: b.domainsTotal }, (_, i) => i + 1);
  const firstFeed = GUARDRAIL_FEED_STATES[0];

  return `
    <div class="telemetry-panel" data-benchmark-panel>
      <div class="telemetry-head">
        <span class="mono-label">${esc(b.heading)}</span>
        <span class="mono-badge">${esc(b.evalLabel)}</span>
      </div>

      <div class="guardrail-feed" data-guardrail-feed data-tone="${esc(firstFeed.tone)}" aria-live="off">
        <span class="feed-pulse" aria-hidden="true"></span>
        <span class="feed-kicker">LIVE GUARDRAIL</span>
        <span class="feed-text" data-feed-text>
          <span class="feed-signal">${esc(firstFeed.signal)}</span>
          <span class="feed-arrow" aria-hidden="true">→</span>
          <span class="feed-action">${esc(firstFeed.action)}</span>
        </span>
      </div>

      <div class="telemetry-metric">
        <div class="telemetry-gain">
          <span class="gain-value">${esc(b.gainLabel)}</span>
          <span class="gain-note">vs. base model on AppSec eval</span>
        </div>
        <div class="bar-compare" role="img" aria-label="Distilled model beat base model by ${esc(b.gainLabel)} on the ${esc(b.evalLabel)}">
          <div class="bar-row">
            <span class="bar-label">Base model</span>
            <span class="bar-track"><span class="bar-fill bar-fill-base" style="--target-scale: 0.62"></span></span>
            <span class="bar-val">Baseline</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">Distilled</span>
            <span class="bar-track">
              <span class="bar-fill bar-fill-base" style="--target-scale: 0.62"></span>
              <span class="bar-fill bar-fill-delta" style="left: 62%; width: 24%; --target-scale: 1"></span>
            </span>
            <span class="bar-val is-accent">${esc(b.gainLabel)}</span>
          </div>
        </div>
      </div>

      <div class="telemetry-block">
        <div class="block-row">
          <span class="mono-label">Security Domains Won</span>
          <span class="mono-accent">${b.domainsWon}/${b.domainsTotal}</span>
        </div>
        <div class="domain-grid" role="img" aria-label="${b.domainsWon} of ${b.domainsTotal} security domains won">
          ${domains
            .map(
              (n) => `<span class="domain-cell" style="--d-idx: ${n}"><span>D${n}</span><span class="domain-dot" aria-hidden="true"></span></span>`,
            )
            .join('')}
        </div>
      </div>

      <div class="telemetry-block">
        <div class="block-row">
          <span class="mono-label">Monthly HF Downloads</span>
          <span class="mono-strong">${esc(b.totalDownloads)}</span>
        </div>
        <div class="split-list">
          ${b.models
            .map((m) => {
              const pct = total > 0 ? Math.round((m.downloads / total) * 1000) / 10 : 0;
              return `
              <div class="split-item">
                <div class="split-top">
                  <span class="split-name">${esc(m.name)}</span>
                  <span class="mono-strong">${esc(m.downloadsLabel)} <span class="split-pct">(${pct}%)</span></span>
                </div>
                <span class="bar-track is-slim"><span class="bar-fill bar-fill-accent" style="width: ${pct}%; --target-scale: 1"></span></span>
              </div>`;
            })
            .join('')}
        </div>
      </div>

      <div class="spec-row">
        ${b.specs.map((spec) => `<span class="mono-chip">${esc(spec)}</span>`).join('')}
      </div>
      <p class="telemetry-note">${esc(b.footnote)}</p>
    </div>`;
}

function renderIdeToggleFrame(proj) {
  const firstShot = proj.screenshots[0];
  return `
    <div class="showcase-wrap ide-wrap" data-ide-aura="danger">
      <div class="ide-aura" aria-hidden="true"></div>
      <div class="frame-shell frame-ide" data-exhibit="${esc(proj.id)}">
        <div class="frame-bar">
          <div class="seg-control" data-glide-group role="tablist" aria-label="${esc(proj.name)} scan states">
            <span class="glide-pill" aria-hidden="true"></span>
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
    <div class="showcase-wrap mobile-wrap">
      <div class="mobile-aura" aria-hidden="true"></div>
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
  const auraTone = proj.id === 'astrotrust' ? 'indigo' : proj.id === 'cure' ? 'cyan' : 'emerald';
  return `
    <div class="showcase-wrap desktop-wrap" data-aura="${auraTone}">
      <div class="desktop-aura" aria-hidden="true"></div>
      <div class="frame-shell frame-desktop" data-exhibit="${esc(proj.id)}">
        <div class="frame-bar">
          <div class="chrome-left">
            <span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <div class="seg-control" data-glide-group role="tablist" aria-label="${esc(proj.name)} views">
              <span class="glide-pill" aria-hidden="true"></span>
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
  if (proj.visualType === 'benchmark-panel') return renderBenchmarkPanel(proj);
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
          <span class="brand-mark" aria-hidden="true">${esc(PROFILE.monogram)}</span>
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
            class="pill-cta"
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
        <span class="mono-label">Menu</span>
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
      <div class="container footer-inner">
        <p class="footer-copy">© ${new Date().getFullYear()} ${esc(PROFILE.name)} · ${esc(PROFILE.location)}</p>
        <div class="footer-links">
          ${FOOTER.links
            .map((link) =>
              link.scroll
                ? `<a href="${esc(link.href)}" data-scroll class="text-link">${esc(link.label)}</a>`
                : `<a href="${esc(link.href)}" target="_blank" rel="noopener noreferrer" class="text-link">${esc(link.label)}</a>`,
            )
            .join('')}
        </div>
      </div>`;
  }
}

export function renderHero() {
  const hero = document.getElementById('top');
  if (!hero) return;

  hero.innerHTML = `
    <div class="aurora-layer aurora-hero" aria-hidden="true">
      <span class="aurora-blob blob-emerald"></span>
      <span class="aurora-blob blob-cyan"></span>
      <span class="aurora-blob blob-indigo"></span>
    </div>
    <div class="hero-dots" aria-hidden="true"></div>

    <div class="container hero-grid">
      <div class="hero-left">
        <div class="status-pill hero-stagger" style="--stagger: 0">
          <span class="status-dot" aria-hidden="true"></span>
          <span>${esc(PROFILE.availability)}</span>
        </div>

        <h1 class="hero-title hero-stagger" style="--stagger: 1">${renderHeroHeadline(HERO.headline)}</h1>
        <p class="hero-bio hero-stagger" style="--stagger: 2">${esc(HERO.supporting)}</p>

        <div class="hero-actions hero-stagger" style="--stagger: 3">
          <a href="${esc(HERO.primaryCta.href)}" data-scroll class="btn btn-beam">
            <span class="btn-beam-inner">${esc(HERO.primaryCta.label)} <span aria-hidden="true">↓</span></span>
          </a>
          <a
            href="${esc(PROFILE.resumeUrl)}"
            download="${esc(PROFILE.resumeFilename)}"
            class="btn btn-secondary"
          >
            ${esc(HERO.secondaryCta.label)} <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div class="hero-links hero-stagger" style="--stagger: 4">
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

      <dl class="proof-bento" id="proof-bento" aria-label="Proof-of-work metrics">
        ${HERO_PROOFS.map(
          (item, idx) => `
          <div class="bento-tile spotlight-card tilt-card hero-stagger" style="--stagger: ${idx + 2}" data-spotlight data-tilt>
            <dd class="bento-value" data-count-target="${esc(item.value)}">${esc(item.value)}</dd>
            <dt class="bento-label">${esc(item.label)}</dt>
            <dd class="bento-detail">${esc(item.detail)}</dd>
          </div>`,
        ).join('')}
      </dl>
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

  section.innerHTML = `
    <div class="container">
      <div class="section-head reveal">
        <div>
          <p class="section-kicker">${esc(SECTIONS.work.kicker)}</p>
          <h2 class="section-title" id="work-heading">${esc(SECTIONS.work.title)}</h2>
          <p class="section-subtitle">${esc(SECTIONS.work.subtitle)}</p>
        </div>
        <div class="filter-bar" data-glide-group role="group" aria-label="Filter projects by category">
          <span class="glide-pill is-filter-pill" aria-hidden="true"></span>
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

      <div id="projects-container" class="projects-stack">
        ${FEATURED_PROJECTS.map((proj, idx) => {
          const isSpotlight = idx === 0;
          return `
          <article
            class="project-card spotlight-card ${isSpotlight ? 'is-spotlight' : ''} reveal"
            id="project-${esc(proj.id)}"
            data-category="${esc(proj.category)}"
            data-spotlight
          >
            <div class="project-card-inner">
              <div class="project-info">
                <div class="project-meta">
                  <span class="mono-index">${esc(proj.index)}</span>
                  <span class="mono-badge">${esc(proj.period)}</span>
                  <span class="mono-status">${esc(proj.status)}</span>
                </div>

                <h3 class="project-title">${esc(proj.name)}</h3>
                <p class="project-sub">${esc(proj.subtitle)}</p>
                <p class="project-summary">${esc(proj.solution)}</p>

                <ul class="impact-list">
                  ${proj.achievements.map((a) => `<li>${esc(a)}</li>`).join('')}
                </ul>

                <div class="tag-row" aria-label="Technologies used">
                  ${proj.technologies.map((t) => `<span class="tech-tag">${esc(t)}</span>`).join('')}
                </div>

                <div class="project-links">
                  ${renderActionLinks(proj.links)}
                </div>
              </div>

              <div class="project-visual">
                ${renderProjectVisual(proj)}
              </div>
            </div>
          </article>`;
        }).join('')}
      </div>

      <div class="also-built reveal">
        <div class="also-built-head">
          <h3 class="also-built-title">${esc(SECTIONS.work.alsoBuiltTitle)}</h3>
        </div>
        <div class="also-built-list">
          ${ADDITIONAL_PROJECTS.map(
            (proj) => `
            <article class="also-row" id="project-${esc(proj.id)}">
              <div class="also-main">
                <div class="also-title-line">
                  <h4 class="also-name">${esc(proj.name)}</h4>
                  <span class="mono-badge">${esc(proj.period)}</span>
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
                    : `<span class="mono-badge is-muted">${esc(proj.availabilityNote)}</span>`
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
        ${RESEARCH_PAPERS.map(
          (paper, idx) => `
          <article class="research-card spotlight-card reveal" style="--reveal-delay: ${idx * 70}ms" data-spotlight>
            <div class="project-meta">
              <span class="mono-index">${esc(paper.index)}</span>
              <span class="mono-badge">${esc(paper.year)}</span>
              <span class="mono-status">DOI ${esc(paper.doi)}</span>
            </div>

            <h3 class="research-title">${esc(paper.title)}</h3>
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
              <a href="${esc(paper.doiUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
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
          </article>`,
        ).join('')}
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
        <div class="ledger-col reveal">
          <h3 class="mono-label col-title">${esc(SECTIONS.experience.experienceHeading)}</h3>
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

        <div class="ledger-col reveal" style="--reveal-delay: 80ms">
          <h3 class="mono-label col-title">${esc(SECTIONS.experience.educationHeading)}</h3>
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
          <div class="skill-card spotlight-card reveal" style="--reveal-delay: ${idx * 70}ms" data-spotlight>
            <div class="skill-card-head">
              <span class="mono-index">${esc(cat.index)}</span>
              <h3 class="skill-title">${esc(cat.category)}</h3>
            </div>
            <div class="tag-row">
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
    <div class="aurora-layer aurora-contact" aria-hidden="true">
      <span class="aurora-blob blob-emerald-soft"></span>
      <span class="aurora-blob blob-indigo-soft"></span>
    </div>
    <div class="container">
      <div class="contact-card spotlight-card reveal" data-spotlight>
        <div class="contact-main">
          <p class="section-kicker">${esc(SECTIONS.contact.kicker)}</p>
          <h2 class="contact-title" id="contact-heading">${esc(SECTIONS.contact.title)}</h2>
          <p class="contact-copy">${esc(SECTIONS.contact.copy)}</p>

          <div class="contact-actions">
            <button type="button" class="btn btn-primary" data-copy-email>
              <span data-copy-label>${esc(SECTIONS.contact.primaryCtaLabel)}</span>
            </button>
            <a
              href="${esc(PROFILE.resumeUrl)}"
              download="${esc(PROFILE.resumeFilename)}"
              class="btn btn-secondary"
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
