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

export function initMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 1. Hide welcome curtain cleanly after animation */
  const curtain = document.getElementById('welcome-curtain');
  if (curtain) {
    if (prefersReduced) {
      curtain.classList.add('is-done');
    } else {
      window.setTimeout(() => curtain.classList.add('is-done'), 960);
    }
  }

  /* 2. Vermilion scroll progress hairline */
  const progressBar = document.getElementById('scroll-progress');
  let scrollTicking = false;
  const updateBar = () => {
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`;
    }
    scrollTicking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(updateBar);
    },
    { passive: true },
  );
  updateBar();

  /* 3. Scroll-triggered reveals */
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
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );
    reveals.forEach((el) => {
      if (!el.classList.contains('is-visible')) revObs.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* 4. Metric count-up on Hero Bento */
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const bento = document.getElementById('proof-bento');
    const counters = [...document.querySelectorAll('[data-count-target]')];
    if (bento && counters.length) {
      let ran = false;
      const run = () => {
        if (ran) return;
        ran = true;
        const duration = 1000;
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

  /* 5. Cat eye-tracking pupils (clamped, desktop fine pointer only) */
  if (finePointer && !prefersReduced) {
    const cats = () => [...document.querySelectorAll('[data-cat]:not(.is-sleep)')];
    window.addEventListener(
      'pointermove',
      (e) => {
        cats().forEach((cat) => {
          const rect = cat.getBoundingClientRect();
          if (rect.width === 0 || rect.bottom < -60 || rect.top > window.innerHeight + 60) return;
          const cx = rect.left + rect.width * 0.47;
          const cy = rect.top + rect.height * 0.37;
          const dx = e.clientX - cx;
          const dy = e.clientY - cy;
          const angle = Math.atan2(dy, dx);
          const dist = Math.min(1, Math.hypot(dx, dy) / 260);
          const px = (Math.cos(angle) * 3.4 * dist).toFixed(2);
          const py = (Math.sin(angle) * 2.4 * dist).toFixed(2);
          cat.querySelectorAll('[data-pupil]').forEach((p) => {
            p.style.setProperty('--px', `${px}px`);
            p.style.setProperty('--py', `${py}px`);
          });
        });
      },
      { passive: true },
    );
  }

  /* 6. Live Guardrail Feed inside #1 Offline LLMs telemetry panel */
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
      }, 170);
    }, 2800);
  }

  return {
    scrollTo(target) {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (!el) return;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    },
  };
}
