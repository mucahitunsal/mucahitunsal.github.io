/* ================================================================
   COUNTER ANIMATION  (önce tanımla, sonra çağır)
================================================================ */
let countersStarted = false;

function animateCount(el, target) {
  let current = 0;
  const step = target / 55;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
      return;
    }
    el.textContent = Math.floor(current) + '+';
  }, 22);
}

function checkCounters() {
  if (countersStarted) return;
  const stats = document.querySelector('.hero-stats');
  if (!stats) return;
  if (stats.getBoundingClientRect().top < window.innerHeight + 50) {
    countersStarted = true;
    document.querySelectorAll('.stat-num[data-target]').forEach(el => {
      animateCount(el, parseInt(el.dataset.target));
    });
  }
}

/* ================================================================
   SCROLL REVEAL
================================================================ */
function reveal() {
  document.querySelectorAll('.reveal, .timeline-item').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
  checkCounters();
}
window.addEventListener('scroll', reveal, { passive: true });

/* ================================================================
   NAV SCROLL
================================================================ */
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ================================================================
   TYPED TEXT
================================================================ */
const phrases = [
  'Data Scientist @ Yapı Kredi',
  'AI & Machine Learning Engineer',
  'Deep Learning & Computer Vision',
  'GCP & Big Data Specialist',
  'MSc Bilgisayar Bilimleri @ İTÜ',
];
let phraseIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  if (!typedEl) return;
  const current = phrases[phraseIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(type, 2000);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  setTimeout(type, deleting ? 42 : 72);
}

/* ================================================================
   i18n (TR aktif, EN sonra eklenecek)
================================================================ */
const translations = {
  tr: {
    navAbout:     'Hakkımda',
    navExpertise: 'Uzmanlık',
    navSkills:    'Beceriler',
    navExp:       'Deneyim',
    navEdu:       'Eğitim',
    navProjects:  'Projeler',
    navContact:   'İletişim',
    heroBadge:    'Müsait',
    heroBtn1:     'Deneyimi Gör',
    heroBtn2:     'İletişim',
    heroStat1:    'Yıl AI & Data',
    heroStat2:    'Deneyim',
    heroStat3:    'Sertifika',
    heroStat4:    'Dil',
  },
  en: {
    navAbout:     'About',
    navExpertise: 'Expertise',
    navSkills:    'Skills',
    navExp:       'Experience',
    navEdu:       'Education',
    navProjects:  'Projects',
    navContact:   'Contact',
    heroBadge:    'Available',
    heroBtn1:     'View Experience',
    heroBtn2:     'Get In Touch',
    heroStat1:    'Years in AI & Data',
    heroStat2:    'Roles & Projects',
    heroStat3:    'Certifications',
    heroStat4:    'Languages',
  }
};

let currentLang = 'tr';
const langBtn = document.getElementById('lang-toggle');

function setLang(lang) {
  currentLang = lang;
  if (langBtn) langBtn.textContent = lang === 'tr' ? 'EN' : 'TR';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
}

if (langBtn) {
  langBtn.addEventListener('click', () => setLang(currentLang === 'tr' ? 'en' : 'tr'));
}

/* ================================================================
   HERO CANVAS — Matematik temalı arka plan animasyonu
================================================================ */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const SYMBOLS = [
    '∫', 'Σ', '∂', 'π', '∇', '√', '∞', 'α', 'β', 'γ',
    'δ', 'ε', 'θ', 'λ', 'μ', 'σ', 'φ', 'ψ', 'Ω', 'ρ',
    '∈', '∀', '∃', '⊗', '⊕', '≈', '≠', '≤', '≥', '±',
    'ℝ', 'ℕ', 'ℤ', '∏', '∆', '∘', '⟨', '⟩', '‖', '⊤',
    'f(x)', 'dx', 'P(x)', 'E[X]', 'W^T', 'Ax=b',
  ];

  const COLORS = [
    'rgba(200, 169, 126,',  /* krem */
    'rgba(56,  189, 248,',  /* teal */
    'rgba(244, 132,  95,',  /* coral */
    'rgba(107, 203, 119,',  /* green */
  ];

  let W, H, particles, lines;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  /* Nokta partikülleri */
  function makeParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 2 + 1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.30 + 0.08,
    };
  }

  /* Sembol partikülleri */
  function makeSymbol() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -Math.random() * 0.22 - 0.06,   /* hafif yukarı drift */
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      size: Math.random() * 10 + 9,
      alpha: Math.random() * 0.18 + 0.05,
      alphaDir: Math.random() > 0.5 ? 1 : -1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };
  }

  function init() {
    resize();
    const dotCount = Math.floor((W * H) / 18000);
    const symCount = Math.floor((W * H) / 22000);
    particles = Array.from({ length: Math.min(dotCount, 55) }, makeParticle);
    lines     = Array.from({ length: Math.min(symCount,  40) }, makeSymbol);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    /* Bağlantı çizgileri — yakın partiküller arası */
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          const a = (1 - dist / 130) * 0.12;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(200, 169, 126, ${a * 0.8})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    /* Nokta partiküller */
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color} ${p.alpha})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    }

    /* Matematik sembolleri */
    for (const s of lines) {
      ctx.font = `${s.size}px 'Fira Code', monospace`;
      ctx.fillStyle = `${s.color} ${s.alpha})`;
      ctx.fillText(s.symbol, s.x, s.y);

      /* Alpha titremesi */
      s.alpha += s.alphaDir * 0.0008;
      if (s.alpha > 0.22 || s.alpha < 0.04) s.alphaDir *= -1;

      s.x += s.vx;
      s.y += s.vy;
      if (s.y < -30)  { s.y = H + 10; s.x = Math.random() * W; }
      if (s.x < -40)  { s.x = W + 10; }
      if (s.x > W+40) { s.x = -10; }
    }

    requestAnimationFrame(draw);
  }

  init();
  draw();
  window.addEventListener('resize', () => { resize(); init(); }, { passive: true });
}

/* ================================================================
   INIT — sayfa yüklendikten sonra başlat
================================================================ */
window.addEventListener('load', () => {
  setLang('tr');
  type();
  reveal();
  initHeroCanvas();
  setTimeout(checkCounters, 100);
});
