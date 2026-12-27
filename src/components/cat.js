/* ==========================================================================
   MadB0i's Living Guard Cat — Hand-Crafted Interactive SVG Mascot
   Inspired by public/cat-avatar.png (charcoal-black cat, white collar, tie,
   cream inner ears, swishing tail, expressive cursor-tracking eyes).
   ========================================================================== */

export const CAT_PRESENTER_NOTES = {
  'offline-security-llms': {
    pillLabel: '01 LLMs',
    mood: 'llm',
    quote: '3,600+ Hugging Face downloads in a month. Runs 100% offline — zero cloud bill.',
  },
  shipsafe: {
    pillLabel: '02 ShipSafe',
    mood: 'alert',
    quote: 'Caught the leaked .env before push. Try toggling Blocked vs Verified!',
    quoteSafe: '100/100 clean scan. Zero bytes left this machine. Ship it.',
  },
  kavach: {
    pillLabel: '03 KAVACH',
    mood: 'guard',
    quote: 'Default-deny AI agent runtime. 688 tests. Blocked 100% of attacks after tuning.',
  },
  axomquest: {
    pillLabel: '04 AxomQuest',
    mood: 'mobile',
    quote: 'Live on Google Play — 245+ installs, 5,000+ questions & Play Billing.',
  },
  astrotrust: {
    pillLabel: '05 AstroTrust',
    mood: 'detective',
    quote: 'Audited 93 LLM & APK sessions. Published on Zenodo + custom LoRA.',
  },
  cure: {
    pillLabel: '06 C.U.R.E',
    mood: 'builder',
    quote: 'Portable Rust + Tauri Windows toolkit. 680+ automated tests.',
  },
};

export const CAT_HERO_QUOTE =
  "Yo. I'm MadB0i's security cat. He ships offline LLMs & security tools — slide down to inspect the receipts.";

export const CAT_POKE_QUIPS = [
  'Hey! Keep scrolling — the benchmark receipts are legit.',
  'No cloud bills. No telemetry. Only sharp shipping.',
  '688 Rust tests. I audited the litter box too.',
  'Psst — grab the Resume PDF before another team does.',
  'Meow means LGTM in senior engineer.',
];

export const CAT_PURR_QUIPS = [
  'Purr-fect choice. Now grab his Resume!',
  'Purrr... he ships solo like a 3-person team.',
  'High-aura candidate detected. Hit Copy Email!',
  'Careful, petting increases hire probability by +20.3 pts.',
];

export const PAW_PRINT_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <ellipse cx="7.2" cy="8.2" rx="2.1" ry="2.7" transform="rotate(-16 7.2 8.2)"/>
  <ellipse cx="11.2" cy="5.8" rx="1.95" ry="2.6" transform="rotate(-4 11.2 5.8)"/>
  <ellipse cx="15.3" cy="6.6" rx="1.95" ry="2.55" transform="rotate(12 15.3 6.6)"/>
  <ellipse cx="18.2" cy="10.2" rx="1.9" ry="2.45" transform="rotate(26 18.2 10.2)"/>
  <path d="M12.2 11.2c-3.3 0-6.2 2.9-6.2 5.9 0 1.8 1.4 3 3.2 3 1.1 0 2-.5 3-.5s1.9.5 3 .5c1.8 0 3.2-1.2 3.2-3 0-3-2.9-5.9-6.2-5.9z"/>
</svg>`;

export function renderCatSVG({ mood = 'welcome', variant = 'sitting', id = 'cat' } = {}) {
  if (variant === 'sleep') {
    return `
    <div class="cat-wrap is-sleep" data-cat data-mood="sleep" role="img" aria-label="Sleeping curled-up cat resting on the footer wordmark">
      <svg class="cat-svg cat-sleep-svg" viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g class="cat-zzz" fill="#FF4D2E" font-family="IBM Plex Mono, monospace" font-weight="500">
          <text x="150" y="34" font-size="11" class="zzz-1">z</text>
          <text x="164" y="23" font-size="14" class="zzz-2">z</text>
          <text x="180" y="13" font-size="17" class="zzz-3">Z</text>
        </g>
        <!-- Curled tail -->
        <path d="M40 78c-14 0-22-10-18-20 3-8 13-11 22-7" stroke="#111216" stroke-width="10" stroke-linecap="round" fill="none"/>
        <path d="M40 78c-14 0-22-10-18-20 3-8 13-11 22-7" stroke="#1C1F26" stroke-width="6" stroke-linecap="round" fill="none"/>
        <!-- Breathing body -->
        <g class="cat-sleep-body">
          <path d="M44 82c0-28 24-46 58-46 31 0 54 17 58 42 1 5-3 9-8 9H52c-5 0-8-2-8-5z" fill="#181A20" stroke="#111216" stroke-width="3"/>
          <!-- Ears -->
          <path d="M116 42l6-17 15 11" fill="#181A20" stroke="#111216" stroke-width="3" stroke-linejoin="round"/>
          <path d="M121 39l3-9 8 6" fill="#F2F0E9"/>
          <path d="M142 38l12-13 6 19" fill="#181A20" stroke="#111216" stroke-width="3" stroke-linejoin="round"/>
          <path d="M145 38l7-7 3 10" fill="#F2F0E9"/>
          <!-- Head tucked -->
          <ellipse cx="138" cy="60" rx="28" ry="23" fill="#1C1F26" stroke="#111216" stroke-width="3"/>
          <!-- White collar hint -->
          <path d="M108 71c5 7 14 11 22 10l-8-14-14 4z" fill="#FFFFFF" stroke="#111216" stroke-width="2" stroke-linejoin="round"/>
          <!-- Sleepy closed arcs -->
          <path d="M124 60c3 4 9 4 12 0" stroke="#FAF9F5" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M143 60c3 4 9 4 12 0" stroke="#FAF9F5" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Tiny nose -->
          <path d="M137 66l2.5 2.5L142 66" fill="#FF4D2E"/>
          <!-- Whiskers -->
          <path d="M115 65l-12-2M115 69l-11 2M161 65l12-2M161 69l11 2" stroke="#111216" stroke-width="2" stroke-linecap="round"/>
          <!-- Tucked front paw -->
          <ellipse cx="122" cy="83" rx="11" ry="6" fill="#1C1F26" stroke="#111216" stroke-width="2.8"/>
        </g>
        <!-- Crisp baseline shadow -->
        <line x1="28" y1="89" x2="178" y2="89" stroke="#111216" stroke-width="3" stroke-linecap="round" opacity="0.18"/>
      </svg>
    </div>`;
  }

  return `
  <button type="button" class="cat-wrap cat-btn" data-cat data-cat-id="${id}" data-mood="${mood}" aria-label="Pet or poke MadB0i's security cat">
    <svg class="cat-svg" viewBox="0 0 184 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Floating sparkles (shown in welcome/purr/verified moods) -->
      <g class="cat-sparkles" fill="#FF4D2E">
        <path class="spark sp-1" d="M26 30l2.2 5.2L33.5 37l-5.3 1.8L26 44l-2.2-5.2L18.5 37l5.3-1.8z"/>
        <path class="spark sp-2" d="M150 22l2 4.5 4.5 1.8-4.5 1.8-2 4.5-2-4.5-4.5-1.8 4.5-1.8z" fill="#059669"/>
        <circle class="spark sp-3" cx="158" cy="48" r="3" fill="#FF4D2E"/>
      </g>

      <!-- Swishing tail (behind body) -->
      <g class="cat-tail">
        <path d="M122 131c24-2 36-18 32-39-2-10-6-15-9-17" stroke="#111216" stroke-width="14" stroke-linecap="round" fill="none"/>
        <path d="M122 131c24-2 36-18 32-39-2-10-6-15-9-17" stroke="#22252E" stroke-width="8" stroke-linecap="round" fill="none"/>
      </g>

      <!-- Subtle base shadow -->
      <ellipse cx="86" cy="143" rx="46" ry="5" fill="#111216" opacity="0.14"/>

      <!-- Sitting Body -->
      <path d="M48 139c2-24 10-46 21-54h34c11 8 19 30 21 54H48z" fill="#1B1E25" stroke="#111216" stroke-width="3.2" stroke-linejoin="round"/>

      <!-- Signature White Shirt Collar & Tie (matching MadB0i cat-avatar) -->
      <path d="M68 86l18 19-16 6-7-17 5-8z" fill="#FFFFFF" stroke="#111216" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M104 86l-18 19 16 6 7-17-5-8z" fill="#FFFFFF" stroke="#111216" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M86 98l-5 8 5 18 5-18-5-8z" fill="#2563EB" stroke="#111216" stroke-width="2.2" stroke-linejoin="round"/>

      <!-- Front Paws perched cleanly -->
      <ellipse cx="70" cy="138" rx="10" ry="6.5" fill="#22252E" stroke="#111216" stroke-width="3"/>
      <ellipse cx="102" cy="138" rx="10" ry="6.5" fill="#22252E" stroke="#111216" stroke-width="3"/>
      <path d="M67 136v4M73 136v4M99 136v4M105 136v4" stroke="#111216" stroke-width="1.8" stroke-linecap="round"/>

      <!-- Waving Left Paw (welcome mood) -->
      <g class="cat-wave-paw">
        <path d="M51 112c-13-4-21-15-18-26 2-7 10-9 15-4 4 4 5 12 10 18" fill="#1B1E25" stroke="#111216" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="40" cy="84" rx="4.5" ry="4" fill="#FF4D2E" opacity="0.85"/>
      </g>

      <!-- Head Group (tilts gently by mood) -->
      <g class="cat-head">
        <!-- Left & Right Pointed Ears -->
        <g class="cat-ear-left">
          <path d="M50 47L44 13l28 19" fill="#1B1E25" stroke="#111216" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M53 41l-3-18 15 11" fill="#F2F0E9"/>
        </g>
        <g class="cat-ear-right">
          <path d="M122 47l6-34-28 19" fill="#1B1E25" stroke="#111216" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M119 41l3-18-15 11" fill="#F2F0E9"/>
        </g>

        <!-- Head shape -->
        <ellipse cx="86" cy="61" rx="42" ry="34" fill="#1B1E25" stroke="#111216" stroke-width="3.2"/>

        <!-- Whiskers -->
        <g stroke="#111216" stroke-width="2.6" stroke-linecap="round">
          <path d="M46 61L24 57M45 68L25 72"/>
          <path d="M126 61l22-4M127 68l20 4"/>
        </g>

        <!-- Blushing cheeks (purr/verified moods) -->
        <g class="cat-blush" fill="#FF4D2E" opacity="0">
          <ellipse cx="56" cy="69" rx="6.5" ry="3.5"/>
          <ellipse cx="116" cy="69" rx="6.5" ry="3.5"/>
        </g>

        <!-- Open Expressive Eyes (tracking pupils) -->
        <g class="cat-eyes-open">
          <g class="cat-eye-socket">
            <ellipse cx="69" cy="56" rx="9.5" ry="10.5" fill="#FAF9F5" stroke="#111216" stroke-width="2.4"/>
            <g class="cat-pupil-wrap" data-pupil>
              <circle cx="69" cy="56" r="5" fill="#059669" class="cat-iris"/>
              <circle cx="69" cy="56" r="2.7" fill="#111216"/>
              <circle cx="71" cy="53.5" r="1.5" fill="#FFFFFF"/>
            </g>
          </g>
          <g class="cat-eye-socket">
            <ellipse cx="103" cy="56" rx="9.5" ry="10.5" fill="#FAF9F5" stroke="#111216" stroke-width="2.4"/>
            <g class="cat-pupil-wrap" data-pupil>
              <circle cx="103" cy="56" r="5" fill="#059669" class="cat-iris"/>
              <circle cx="103" cy="56" r="2.7" fill="#111216"/>
              <circle cx="105" cy="53.5" r="1.5" fill="#FFFFFF"/>
            </g>
          </g>
        </g>

        <!-- Happy Closed Arcs (^ ^) for verified / purr -->
        <g class="cat-eyes-happy" stroke="#FAF9F5" stroke-width="3.2" stroke-linecap="round" fill="none">
          <path d="M59 58c3.5-8 15.5-8 19 0"/>
          <path d="M94 58c3.5-8 15.5-8 19 0"/>
        </g>

        <!-- Fierce Bouncer Brows (guard / alert / builder) -->
        <g class="cat-brows" stroke="#FAF9F5" stroke-width="2.8" stroke-linecap="round" opacity="0">
          <path d="M58 45l17 6"/>
          <path d="M114 45l-17 6"/>
        </g>

        <!-- Scanner Visor (llm mood) -->
        <g class="cat-visor" opacity="0">
          <rect x="49" y="47" width="74" height="19" rx="6" fill="#111216" stroke="#059669" stroke-width="2.6"/>
          <rect x="54" y="53" width="64" height="4" rx="2" fill="#10B981"/>
          <rect x="56" y="53" width="20" height="4" rx="2" fill="#A7F3D0" class="visor-sweep"/>
        </g>

        <!-- Detective Magnifier (astrotrust mood) -->
        <g class="cat-magnifier" opacity="0">
          <circle cx="103" cy="56" r="13" fill="rgba(255,77,46,0.14)" stroke="#FF4D2E" stroke-width="3"/>
          <line x1="112" y1="66" x2="124" y2="79" stroke="#FF4D2E" stroke-width="4" stroke-linecap="round"/>
        </g>

        <!-- Nose & Mouth variations -->
        <path d="M83 66l3 3.2L89 66" fill="#FF4D2E"/>
        <path class="cat-mouth-cool" d="M77 74c3.5-3.2 14.5-3.2 18 0" stroke="#FAF9F5" stroke-width="2.4" stroke-linecap="round" fill="none"/>
        <path class="cat-mouth-smile" d="M77 71c4 5.5 14 5.5 18 0" stroke="#FAF9F5" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0"/>
        <ellipse class="cat-mouth-alert" cx="86" cy="75" rx="4.5" ry="5" fill="#FF4D2E" opacity="0"/>
      </g>

      <!-- Tiny Shield Glint Badge (guard mood) -->
      <g class="cat-shield" opacity="0">
        <path d="M138 78l11 4v8c0 7-4.5 12-11 15-6.5-3-11-8-11-15v-8l11-4z" fill="#059669" stroke="#111216" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M134 90l3 3 6-6" stroke="#FAF9F5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>
  </button>`;
}

export function setCatMood(el, mood) {
  if (!el || !mood) return;
  el.setAttribute('data-mood', mood);
}
