import { GUARDRAIL_FEED_STATES } from '../components/render.js';

function parseMetricValue(str) {
  const match = String(str).trim().match(/^([\d,]+)(.*)$/);
  if (!match) return null;
  const num = Number(match[1].replace(/,/g, ''));
  if (Number.isNaN(num)) return null;
  return { num, suffix: match[2] || '', useCommas: match[1].includes(',') };
}

function formatMetric(val, meta) {
  const rounded = Math.round(val);
  const body = meta.useCommas ? rounded.toLocaleString('en-US') : String(rounded);
  return `${body}${meta.suffix}`;
}

export function positionGlidePill(group, activeEl) {
  const pill = group?.querySelector('.glide-pill');
  if (!pill || !activeEl) return;
  pill.style.width = `${activeEl.offsetWidth}px`;
  pill.style.height = `${activeEl.offsetHeight}px`;
  pill.style.transform = `translate3d(${activeEl.offsetLeft}px, ${activeEl.offsetTop}px, 0)`;
}

export function initMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 1. Sticky Header Scroll Progress Bar (rAF-throttled) */
  const progressBar = document.getElementById('scroll-progress');
  let scrollTicking = false;
  function updateScrollBar() {
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    scrollTicking = false;
  }
  window.addEventListener(
    'scroll',
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollBar);
    },
    { passive: true },
  );
  updateScrollBar();

  /* 2. Staggered Scroll Reveals + Benchmark Fill Bars */
  const reveals = [...document.querySelectorAll('.reveal')];
  const benchPanel = document.querySelector('[data-benchmark-panel]');

  if (!prefersReduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('has-observer');
    const vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.96) el.classList.add('is-visible');
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -28px 0px' },
    );
    reveals.forEach((el) => {
      if (!el.classList.contains('is-visible')) revealObserver.observe(el);
    });

    if (benchPanel) {
      if (benchPanel.getBoundingClientRect().top < vh * 0.95) {
        benchPanel.classList.add('is-animated');
      } else {
        const barObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add('is-animated');
              barObserver.unobserve(entry.target);
            });
          },
          { threshold: 0.2 },
        );
        barObserver.observe(benchPanel);
      }
    }
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
    benchPanel?.classList.add('is-animated');
  }

  /* 3. Metric Count-Up (ease-out cubic) on Hero Bento */
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const bento = document.getElementById('proof-bento');
    const counters = [...document.querySelectorAll('[data-count-target]')];
    if (bento && counters.length) {
      let ran = false;
      const runCounters = () => {
        if (ran) return;
        ran = true;
        const duration = 1100;
        const start = performance.now();
        const items = counters
          .map((el) => ({ el, meta: parseMetricValue(el.getAttribute('data-count-target')) }))
          .filter((x) => x.meta);
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          items.forEach(({ el, meta }) => {
            el.textContent = formatMetric(meta.num * eased, meta);
          });
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };

      const countObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            runCounters();
            countObserver.disconnect();
          }
        },
        { threshold: 0.2 },
      );
      countObserver.observe(bento);
    }
  }

  /* 4. Cursor-Tracking Radial Spotlight Glow + Subtle 3D Tilt (desktop only) */
  if (finePointer) {
    document.querySelectorAll('[data-spotlight]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
      });
    });

    if (!prefersReduced) {
      document.querySelectorAll('[data-tilt]').forEach((tile) => {
        tile.addEventListener('pointermove', (e) => {
          const rect = tile.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          tile.style.setProperty('--rx', `${(-py * 7).toFixed(2)}deg`);
          tile.style.setProperty('--ry', `${(px * 7).toFixed(2)}deg`);
          tile.style.setProperty('--lift', '-3px');
        });
        tile.addEventListener('pointerleave', () => {
          tile.style.setProperty('--rx', '0deg');
          tile.style.setProperty('--ry', '0deg');
          tile.style.setProperty('--lift', '0px');
        });
      });
    }
  }

  /* 5. Live Guardrail Feed Cycler inside #1 Spotlight Telemetry Panel */
  const feedEl = document.querySelector('[data-guardrail-feed]');
  const feedText = feedEl?.querySelector('[data-feed-text]');
  if (feedEl && feedText && !prefersReduced && GUARDRAIL_FEED_STATES.length > 1) {
    let idx = 0;
    window.setInterval(() => {
      idx = (idx + 1) % GUARDRAIL_FEED_STATES.length;
      const next = GUARDRAIL_FEED_STATES[idx];
      feedText.classList.add('is-swapping');
      window.setTimeout(() => {
        feedEl.setAttribute('data-tone', next.tone);
        const sig = feedText.querySelector('.feed-signal');
        const act = feedText.querySelector('.feed-action');
        if (sig) sig.textContent = next.signal;
        if (act) act.textContent = next.action;
        feedText.classList.remove('is-swapping');
      }, 180);
    }, 2900);
  }

  /* 6. Gliding Pill Sync on Init & Resize */
  const syncAllPills = () => {
    document.querySelectorAll('[data-glide-group]').forEach((group) => {
      const active = group.querySelector('[aria-selected="true"], [aria-pressed="true"]');
      if (active) positionGlidePill(group, active);
    });
  };
  requestAnimationFrame(syncAllPills);
  if (document.fonts?.ready) document.fonts.ready.then(syncAllPills);
  window.addEventListener('resize', syncAllPills, { passive: true });

  return {
    scrollTo(target) {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (!el) return;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    },
    syncPills: syncAllPills,
  };
}
