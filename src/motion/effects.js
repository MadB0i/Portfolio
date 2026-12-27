import { GUARDRAIL_FEED_STATES } from '../components/render.js';

function parseMetricValue(str) {
  const match = String(str).trim().match(/^([\d,]+)(.*)$/);
  if (!match) return null;
  const num = Number(match[1].replace(/,/g, ''));
  return Number.isNaN(num) ? null : { num, suffix: match[2] || '', useCommas: match[1].includes(',') };
}

function formatMetric(val, meta) {
  const rounded = Math.round(val);
  return `${meta.useCommas ? rounded.toLocaleString('en-US') : rounded}${meta.suffix}`;
}

export function initMotion({ onScrollFrame } = {}) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 1. Dismiss opening welcome curtain cleanly */
  const curtain = document.getElementById('welcome-curtain');
  if (curtain) {
    if (prefersReduced) curtain.classList.add('is-done');
    else window.setTimeout(() => curtain.classList.add('is-done'), 880);
  }

  /* 2. Cached scroll metrics (ZERO getBoundingClientRect inside scroll!) */
  const progressBar = document.getElementById('scroll-progress');
  let maxScroll = 1;
  const refreshScrollBounds = () => {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  };
  refreshScrollBounds();

  let resizeTimer = 0;
  window.addEventListener(
    'resize',
    () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(refreshScrollBounds, 120);
    },
    { passive: true },
  );

  let rafPending = false;
  const onFrame = () => {
    rafPending = false;
    const y = window.scrollY;
    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / maxScroll))})`;
    }
    if (onScrollFrame) onScrollFrame(y);
  };

  window.addEventListener(
    'scroll',
    () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(onFrame);
    },
    { passive: true },
  );
  onFrame();

  /* 3. Staggered Scroll Reveals */
  const reveals = [...document.querySelectorAll('.reveal')];
  if (!prefersReduced && 'IntersectionObserver' in window && reveals.length) {
    document.documentElement.classList.add('has-observer');
    const vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.96) el.classList.add('is-visible');
    });
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-visible');
          revObs.unobserve(e.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' },
    );
    reveals.forEach((el) => {
      if (!el.classList.contains('is-visible')) revObs.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* 4. Hero Metric Count-Up */
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const bento = document.getElementById('proof-bento');
    const counters = [...document.querySelectorAll('[data-count-target]')];
    if (bento && counters.length) {
      let ran = false;
      const run = () => {
        if (ran) return;
        ran = true;
        const start = performance.now();
        const duration = 950;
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
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            run();
            obs.disconnect();
          }
        },
        { threshold: 0.15 },
      );
      obs.observe(bento);
    }
  }

  /* 5. Clamped Eye-Tracking Pupils (rAF-throttled, desktop only) */
  if (finePointer && !prefersReduced) {
    let mouseX = 0;
    let mouseY = 0;
    let eyeTick = false;
    const catEls = [...document.querySelectorAll('[data-cat]:not(.is-sleep)')];
    const updateEyes = () => {
      eyeTick = false;
      const vh = window.innerHeight;
      catEls.forEach((cat) => {
        const rect = cat.getBoundingClientRect();
        if (rect.width === 0 || rect.bottom < -60 || rect.top > vh + 60) return;
        const cx = rect.left + rect.width * 0.47;
        const cy = rect.top + rect.height * 0.37;
        const dx = mouseX - cx;
        const dy = mouseY - cy;
        const angle = Math.atan2(dy, dx);
        const dist = Math.min(1, Math.hypot(dx, dy) / 260);
        const px = (Math.cos(angle) * 3.4 * dist).toFixed(2);
        const py = (Math.sin(angle) * 2.4 * dist).toFixed(2);
        cat.querySelectorAll('[data-pupil]').forEach((p) => {
          p.style.setProperty('--px', `${px}px`);
          p.style.setProperty('--py', `${py}px`);
        });
      });
    };
    window.addEventListener(
      'pointermove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (eyeTick) return;
        eyeTick = true;
        requestAnimationFrame(updateEyes);
      },
      { passive: true },
    );
  }

  /* 6. Guardrail Feed Cycler inside Slide 01 Dark-Glass Benchmark tab */
  const feedEl = document.querySelector('[data-guardrail-feed]');
  const feedText = feedEl?.querySelector('[data-feed-text]');
  if (feedEl && feedText && !prefersReduced) {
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
      }, 160);
    }, 2900);
  }

  return {
    refreshBounds: refreshScrollBounds,
    scrollTo(target) {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (!el) return;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    },
  };
}
