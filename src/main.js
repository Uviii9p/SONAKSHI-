import './style.css';

/* ═══════════════════════════════════════════════════════════════
   SISTER'S MEMORY WEBSITE — MAIN APPLICATION
   ═══════════════════════════════════════════════════════════════ */

// ─── DATA ───────────────────────────────────────────────────────
const DATA = {
  typingWords: [
    'Amazing Sister ❤️',
    'Best Friend 🌸',
    'Forever Family ✨',
    'My Hero 💖',
    'Greatest Blessing 🌷',
  ],

  jarMessages: [
    '"You always made me laugh when I needed it most."',
    '"You believed in me when no one else did."',
    '"I\'ll always protect you, no matter what."',
    '"You are my sunshine on rainy days."',
    '"Remember our late-night talks and secret jokes?"',
    '"You make every ordinary day feel extraordinary."',
    '"Thank you for being my safe place."',
    '"Our bond is unbreakable, across time and distance."',
    '"You taught me what unconditional love truly means."',
    '"Every moment with you is a gift I cherish."',
    '"Your hugs can fix anything in this world."',
    '"Growing up with you was the greatest adventure."',
  ],

  compliments: [
    'You have the kindest heart I\'ve ever known.',
    'Your smile could light up the darkest room.',
    'You inspire everyone lucky enough to know you.',
    'You are truly one of a kind — irreplaceable.',
    'You are deeply and endlessly loved.',
    'Your strength takes my breath away.',
    'You make the world more beautiful just by existing.',
    'You are a ray of pure sunshine.',
    'Your laughter is the most beautiful melody.',
    'You are simply extraordinary in every way.',
    'Your compassion changes lives, including mine.',
    'You deserve all the happiness the universe can offer.',
  ],

  wishes: [
    '✨ May you smile forever and ever.',
    '🌟 May every dream you have come true.',
    '💫 May happiness always follow you.',
    '⭐ May your heart always be full of love.',
    '🌠 May life bring you endless joy.',
    '💖 May you always shine as bright as you do.',
    '🌈 May love surround you in everything.',
    '🦋 May peace and serenity fill your soul.',
    '🌸 May every day feel like spring.',
    '🌻 May you always know how deeply you are loved.',
  ],

  reasons: [
    { icon: '🌷', title: 'Your Kindness', desc: 'You see the best in everyone and make them feel it too.' },
    { icon: '😊', title: 'Your Smile', desc: 'It lights up every room and heals every wound.' },
    { icon: '💖', title: 'Your Heart', desc: 'So pure, so warm, so full of unconditional love.' },
    { icon: '🌈', title: 'Your Support', desc: 'Always there — in every storm and every celebration.' },
    { icon: '⭐', title: 'Your Strength', desc: 'You face every challenge with grace and courage.' },
    { icon: '🎁', title: 'Your Caring Soul', desc: 'You always know exactly what someone needs.' },
  ],

  gallery: [
    { src: '/photos/sister1.jpg', caption: 'My Beautiful Sister 💖' },
    { src: '/photos/sister2.jpg', caption: 'Graceful & Gorgeous 🌸' },
    { src: '/photos/sister3.jpg', caption: 'Prettiest Smile Ever ✨' },
  ],
};

// ─── LOADING SCREEN ─────────────────────────────────────────────
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 1200);
  });
  // Fallback — hide after 3s regardless
  setTimeout(() => loader.classList.add('hidden'), 3000);
}

// ─── PARTICLE SYSTEM ────────────────────────────────────────────
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: -1000, y: -1000 };
    this.resize();
    window.addEventListener('resize', () => this.resize());
    document.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
    this.createParticles();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    const count = Math.min(60, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.4 + 0.1,
        isHeart: Math.random() > 0.75,
      });
    }
  }

  drawHeart(x, y, s) {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.moveTo(x, y - s / 4);
    ctx.bezierCurveTo(x - s / 2, y - s, x - s, y - s / 4, x, y + s / 2);
    ctx.moveTo(x, y - s / 4);
    ctx.bezierCurveTo(x + s / 2, y - s, x + s, y - s / 4, x, y + s / 2);
    ctx.fill();
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';

    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = this.canvas.width;
      if (p.x > this.canvas.width) p.x = 0;
      if (p.y < 0) p.y = this.canvas.height;
      if (p.y > this.canvas.height) p.y = 0;

      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const glow = dist < 180 ? 1 - dist / 180 : 0;
      const alpha = p.opacity + glow * 0.4;

      const color = dark
        ? `rgba(167, 139, 250, ${alpha})`
        : `rgba(244, 114, 182, ${alpha})`;
      this.ctx.fillStyle = color;

      if (p.isHeart) {
        this.drawHeart(p.x, p.y, p.size * 2.5);
      } else {
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size + glow * 3, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }
    requestAnimationFrame(() => this.animate());
  }
}

// ─── TYPING EFFECT ──────────────────────────────────────────────
class TypeWriter {
  constructor(el, words) {
    this.el = el;
    this.words = words;
    this.wordIdx = 0;
    this.charIdx = 0;
    this.deleting = false;
    this.tick();
  }

  tick() {
    const word = this.words[this.wordIdx];
    this.charIdx += this.deleting ? -1 : 1;
    this.el.textContent = word.substring(0, this.charIdx);

    let delay = this.deleting ? 40 : 80;

    if (!this.deleting && this.charIdx === word.length) {
      delay = 2200;
      this.deleting = true;
    } else if (this.deleting && this.charIdx === 0) {
      this.deleting = false;
      this.wordIdx = (this.wordIdx + 1) % this.words.length;
      delay = 500;
    }
    setTimeout(() => this.tick(), delay);
  }
}

// ─── SCROLL REVEAL ──────────────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

// ─── LETTER LINE REVEAL ─────────────────────────────────────────
function initLetterReveal() {
  const lines = document.querySelectorAll('.letter-line');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const allLines = entry.target.parentElement.querySelectorAll('.letter-line');
          allLines.forEach((line, i) => {
            setTimeout(() => line.classList.add('visible'), i * 200);
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );
  if (lines.length > 0) observer.observe(lines[0]);
}

// ─── GALLERY ────────────────────────────────────────────────────
function initGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  DATA.gallery.forEach((img) => {
    const item = document.createElement('div');
    item.className = 'gallery-item reveal';
    item.innerHTML = `
      <img src="${img.src}" alt="${img.caption}" loading="lazy">
      <div class="gallery-caption">
        <span class="heart-pop">💖</span>
        <h4>${img.caption}</h4>
      </div>
    `;
    item.addEventListener('click', () => openLightbox(img.src, img.caption));
    grid.appendChild(item);
  });
}

function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption;
  lb.classList.add('active');
}

function initLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  document.getElementById('lightbox-close').addEventListener('click', () => lb.classList.remove('active'));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('active'); });
}

// ─── REASONS ────────────────────────────────────────────────────
function initReasons() {
  const grid = document.getElementById('reasons-grid');
  if (!grid) return;

  DATA.reasons.forEach((r, i) => {
    const card = document.createElement('div');
    card.className = 'reason-card glass-card reveal';
    card.style.transitionDelay = `${i * 0.08}s`;
    card.innerHTML = `
      <div class="reason-icon">${r.icon}</div>
      <h3 class="reason-title">${r.title}</h3>
      <p class="reason-desc">${r.desc}</p>
    `;
    grid.appendChild(card);
  });
}

// ─── MEMORY JAR ─────────────────────────────────────────────────
function initMemoryJar() {
  const jar = document.getElementById('jar-click');
  const msgEl = document.getElementById('jar-message');
  if (!jar || !msgEl) return;

  jar.addEventListener('click', () => {
    const msg = DATA.jarMessages[Math.floor(Math.random() * DATA.jarMessages.length)];
    const p = msgEl.querySelector('p');

    // Animate out
    p.style.opacity = '0';
    p.style.transform = 'translateY(10px)';

    // Shake jar
    jar.style.animation = 'none';
    void jar.offsetHeight;
    jar.style.animation = 'jarShake 0.5s var(--ease-spring)';

    setTimeout(() => {
      p.textContent = msg;
      p.style.transition = 'all 0.5s var(--ease-out-expo)';
      p.style.opacity = '1';
      p.style.transform = 'translateY(0)';
    }, 250);

    // Sparkle burst
    createSparkles(jar.getBoundingClientRect());
  });
}

// ─── WISHES (STARS) ─────────────────────────────────────────────
function initWishes() {
  const sky = document.getElementById('wishes-sky');
  const display = document.getElementById('wish-display');
  if (!sky || !display) return;

  const positions = [
    { top: '15%', left: '10%' }, { top: '30%', left: '30%' },
    { top: '20%', left: '55%' }, { top: '50%', left: '15%' },
    { top: '40%', left: '75%' }, { top: '65%', left: '40%' },
    { top: '25%', left: '85%' }, { top: '55%', left: '60%' },
    { top: '70%', left: '80%' }, { top: '45%', left: '45%' },
  ];

  positions.forEach((pos, i) => {
    const star = document.createElement('div');
    star.className = 'wish-star';
    star.textContent = '⭐';
    star.style.top = pos.top;
    star.style.left = pos.left;
    star.style.animationDelay = `${i * 0.3}s`;

    star.addEventListener('click', () => {
      const wish = DATA.wishes[i % DATA.wishes.length];
      const p = display.querySelector('p');
      p.style.opacity = '0';
      p.style.transform = 'scale(0.9)';
      setTimeout(() => {
        p.textContent = wish;
        p.style.transition = 'all 0.5s var(--ease-spring)';
        p.style.opacity = '1';
        p.style.transform = 'scale(1)';
      }, 200);
      createSparkles(star.getBoundingClientRect());
    });

    sky.appendChild(star);
  });
}

// ─── COMPLIMENT GENERATOR ───────────────────────────────────────
function initCompliments() {
  const btn = document.getElementById('btn-compliment');
  const text = document.getElementById('compliment-text');
  if (!btn || !text) return;

  btn.addEventListener('click', () => {
    const comp = DATA.compliments[Math.floor(Math.random() * DATA.compliments.length)];
    text.style.opacity = '0';
    text.style.transform = 'scale(0.9)';
    setTimeout(() => {
      text.textContent = `"${comp}"`;
      text.style.transition = 'all 0.5s var(--ease-spring)';
      text.style.opacity = '1';
      text.style.transform = 'scale(1)';
    }, 250);
    createConfetti();
  });
}

// ─── CONFETTI ───────────────────────────────────────────────────
function createConfetti() {
  const colors = ['#f472b6', '#a78bfa', '#c084fc', '#fbbf24', '#fda4af', '#ddd6fe'];
  for (let i = 0; i < 50; i++) {
    const el = document.createElement('div');
    const size = Math.random() * 8 + 4;
    el.style.cssText = `
      position:fixed; width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      top:50%; left:50%;
      border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
      pointer-events:none; z-index:9999;
    `;
    document.body.appendChild(el);

    const angle = Math.random() * Math.PI * 2;
    const vel = Math.random() * 350 + 150;
    const vx = Math.cos(angle) * vel;
    const vy = Math.sin(angle) * vel;

    el.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${vx}px,${vy + 250}px) rotate(${Math.random()*720}deg)`, opacity: 0 },
    ], { duration: 1400 + Math.random() * 600, easing: 'cubic-bezier(0.25,0.46,0.45,0.94)' });
    setTimeout(() => el.remove(), 2000);
  }
}

// ─── SPARKLES BURST ─────────────────────────────────────────────
function createSparkles(rect) {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < 12; i++) {
    const s = document.createElement('div');
    s.textContent = ['✨', '💖', '⭐', '🌸'][Math.floor(Math.random() * 4)];
    s.style.cssText = `
      position:fixed; left:${cx}px; top:${cy}px;
      pointer-events:none; z-index:9999;
      font-size:${0.8 + Math.random() * 0.8}rem;
    `;
    document.body.appendChild(s);
    const angle = (Math.PI * 2 / 12) * i;
    const dist = 40 + Math.random() * 60;
    s.animate([
      { transform: 'translate(-50%,-50%) scale(0)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(angle)*dist}px), calc(-50% + ${Math.sin(angle)*dist}px)) scale(1)`, opacity: 0 },
    ], { duration: 700, easing: 'ease-out' });
    setTimeout(() => s.remove(), 700);
  }
}

// ─── BALLOONS ───────────────────────────────────────────────────
function createBalloons() {
  const items = ['🎈', '🎈', '❤️', '💖', '🌸', '🎀', '✨'];
  for (let i = 0; i < 18; i++) {
    const b = document.createElement('div');
    b.textContent = items[Math.floor(Math.random() * items.length)];
    b.style.cssText = `
      position:fixed; bottom:-50px; left:${Math.random()*100}vw;
      font-size:${1.5 + Math.random()*2}rem;
      pointer-events:none; z-index:9999;
    `;
    document.body.appendChild(b);
    b.animate([
      { transform: 'translateY(0) rotate(0)', opacity: 1 },
      { transform: `translateY(-${window.innerHeight + 100}px) rotate(${Math.random()*360}deg)`, opacity: 0 },
    ], { duration: 3000 + Math.random() * 2000, easing: 'ease-out' });
    setTimeout(() => b.remove(), 5000);
  }
}

// ─── GIFT BOX ───────────────────────────────────────────────────
function initGiftBox() {
  const box = document.getElementById('gift-box');
  const reveal = document.getElementById('gift-reveal');
  if (!box || !reveal) return;

  box.addEventListener('click', () => {
    box.animate([
      { transform: 'scale(1) rotate(0)' },
      { transform: 'scale(1.2) rotate(10deg)' },
      { transform: 'scale(0) rotate(30deg)', opacity: 0 },
    ], { duration: 600, easing: 'ease-in', fill: 'forwards' });

    setTimeout(() => {
      box.style.display = 'none';
      reveal.classList.add('active');
      reveal.style.display = 'block';
      createConfetti();
      createBalloons();
    }, 600);
  });
}

// ─── GUESTBOOK ──────────────────────────────────────────────────
function initGuestbook() {
  const form = document.getElementById('guestbook-form');
  const entries = document.getElementById('guestbook-entries');
  if (!form || !entries) return;

  const saved = JSON.parse(localStorage.getItem('gb_entries') || '[]');
  saved.forEach((e) => renderEntry(entries, e, false));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('gb-name').value.trim();
    const message = document.getElementById('gb-message').value.trim();
    if (!name || !message) return;

    const entry = { name, message, time: new Date().toLocaleString() };
    renderEntry(entries, entry, true);
    saved.unshift(entry);
    localStorage.setItem('gb_entries', JSON.stringify(saved));
    form.reset();
    createSparkles(form.getBoundingClientRect());
  });
}

function renderEntry(container, { name, message, time }, animate) {
  const el = document.createElement('div');
  el.className = 'gb-entry';
  el.innerHTML = `
    <div class="gb-entry-name">❤️ ${name}</div>
    <div class="gb-entry-msg">${message}</div>
    <div class="gb-entry-time">${time || ''}</div>
  `;
  if (animate) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'all 0.5s var(--ease-out-expo)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 50);
  }
  container.prepend(el);
}

// ─── MUSIC PLAYER (YouTube IFrame API) ──────────────────────────
function initMusicPlayer() {
  const btn = document.getElementById('music-toggle');
  const progress = document.getElementById('music-progress');
  const vis = document.getElementById('music-vis');
  if (!btn) return;

  let playing = false;
  let ytPlayer = null;
  let progressInterval = null;

  // YouTube IFrame API ready callback (global)
  window.onYouTubeIframeAPIReady = () => {
    ytPlayer = new YT.Player('yt-player', {
      videoId: 'Gbi-2SwWs9Q',
      playerVars: {
        autoplay: 0,
        loop: 1,
        playlist: 'Gbi-2SwWs9Q', // required for loop
        controls: 0,
        disablekb: 1,
        modestbranding: 1,
        rel: 0,
      },
      events: {
        onReady: () => {
          ytPlayer.setVolume(70);
        },
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.ENDED) {
            ytPlayer.playVideo(); // fallback loop
          }
        },
      },
    });
  };

  // If API already loaded (race condition)
  if (window.YT && window.YT.Player) {
    window.onYouTubeIframeAPIReady();
  }

  btn.addEventListener('click', () => {
    if (!ytPlayer || typeof ytPlayer.playVideo !== 'function') return;

    if (playing) {
      ytPlayer.pauseVideo();
      btn.querySelector('.play-icon').textContent = '▶';
      vis?.classList.remove('playing');
      clearInterval(progressInterval);
    } else {
      ytPlayer.playVideo();
      btn.querySelector('.play-icon').textContent = '⏸';
      vis?.classList.add('playing');
      // Update progress bar
      progressInterval = setInterval(() => {
        if (ytPlayer && ytPlayer.getDuration) {
          const dur = ytPlayer.getDuration();
          const cur = ytPlayer.getCurrentTime();
          if (dur > 0 && progress) {
            progress.style.width = `${(cur / dur) * 100}%`;
          }
        }
      }, 500);
    }
    playing = !playing;
  });
}



// ─── CUSTOM CURSOR ──────────────────────────────────────────────
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring || 'ontouchstart' in window) {
    dot?.remove();
    ring?.remove();
    document.body.style.cursor = 'auto';
    return;
  }

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  // Smooth ring follow
  function followRing() {
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(followRing);
  }
  followRing();

  // Hover states
  const hovers = document.querySelectorAll('a, button, .gallery-item, .jar-visual, .gift-box-3d, .wish-star');
  hovers.forEach((el) => {
    el.addEventListener('mouseenter', () => { dot.classList.add('hover'); ring.classList.add('hover'); });
    el.addEventListener('mouseleave', () => { dot.classList.remove('hover'); ring.classList.remove('hover'); });
  });

  // Sparkle trail
  let throttle = 0;
  document.addEventListener('mousemove', (e) => {
    throttle++;
    if (throttle % 8 !== 0) return;
    const sp = document.createElement('div');
    sp.textContent = '✨';
    sp.style.cssText = `
      position:fixed; left:${e.clientX}px; top:${e.clientY}px;
      pointer-events:none; z-index:9998;
      font-size:${0.5 + Math.random()*0.6}rem;
    `;
    document.body.appendChild(sp);
    sp.animate([
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 0.8 },
      { transform: `translate(calc(-50% + ${(Math.random()-0.5)*50}px), calc(-50% - ${20+Math.random()*30}px)) scale(0)`, opacity: 0 },
    ], { duration: 600, easing: 'ease-out' });
    setTimeout(() => sp.remove(), 600);
  });
}

// ─── NAV SCROLL EFFECT ──────────────────────────────────────────
function initNav() {
  const nav = document.getElementById('main-nav');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const links = document.querySelector('.nav-links');

  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  if (menuBtn && links) {
    menuBtn.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => links.classList.remove('open'));
    });
  }
}

// ─── SHOOTING STARS ─────────────────────────────────────────────
function initShootingStars() {
  setInterval(() => {
    if (Math.random() > 0.4) return;
    const star = document.createElement('div');
    const x = Math.random() * window.innerWidth;
    star.style.cssText = `
      position:fixed; top:-5px; left:${x}px;
      width:2px; height:2px;
      background:white; border-radius:50%;
      box-shadow: 0 0 6px 2px rgba(255,255,255,0.5),
                  -20px 0 15px rgba(255,255,255,0.2);
      pointer-events:none; z-index:-1;
    `;
    document.body.appendChild(star);
    star.animate([
      { transform: 'translate(0,0)', opacity: 1 },
      { transform: `translate(${150+Math.random()*200}px,${350+Math.random()*300}px)`, opacity: 0 },
    ], { duration: 1000 + Math.random()*500, easing: 'ease-in' });
    setTimeout(() => star.remove(), 1500);
  }, 2500);
}

// ─── RIPPLE CLICK ───────────────────────────────────────────────
function initRipple() {
  document.addEventListener('click', (e) => {
    const r = document.createElement('div');
    r.style.cssText = `
      position:fixed; left:${e.clientX}px; top:${e.clientY}px;
      width:0; height:0; border-radius:50%;
      border:2px solid var(--accent-1);
      pointer-events:none; z-index:9997;
      transform:translate(-50%,-50%);
    `;
    document.body.appendChild(r);
    r.animate([
      { width: '0', height: '0', opacity: 0.6 },
      { width: '80px', height: '80px', opacity: 0 },
    ], { duration: 500, easing: 'ease-out' });
    setTimeout(() => r.remove(), 500);
  });
}

// ─── JAR SHAKE KEYFRAME (injected) ──────────────────────────────
function injectStyles() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes jarShake {
      0%, 100% { transform: rotate(0deg); }
      20% { transform: rotate(-12deg); }
      40% { transform: rotate(10deg); }
      60% { transform: rotate(-6deg); }
      80% { transform: rotate(4deg); }
    }
  `;
  document.head.appendChild(style);
}

// ─── INIT EVERYTHING ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectStyles();
  initLoader();

  // Particles
  const canvas = document.getElementById('particles-canvas');
  if (canvas) new ParticleSystem(canvas);

  // Typing
  const typingEl = document.getElementById('typing-text');
  if (typingEl) new TypeWriter(typingEl, DATA.typingWords);

  // Content sections
  initGallery();
  initLightbox();
  initReasons();
  initLetterReveal();
  initMemoryJar();
  initWishes();
  initCompliments();
  initGiftBox();
  initGuestbook();
  initMusicPlayer();

  // Global effects

  initCursor();
  initNav();
  initScrollReveal();
  initShootingStars();
  initRipple();
});
