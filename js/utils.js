/* ==========================================================================
   UTILS.JS — Ambient Particles, Butterflies, Custom Cursor, Confetti & Audio
   ========================================================================== */

(function () {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message, duration = 2600) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, duration);
  }

  /* ------------------------------------------------------------------------
     Personalized Greeting Based on Current Date
     ------------------------------------------------------------------------ */
  function getDateGreeting(config) {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const today = `${mm}-${dd}`;
    const formatted = now.toLocaleDateString(undefined, {
      month: "long",
      day: "numeric"
    });

    if (config.birthdayMonthDay && today === config.birthdayMonthDay) {
      return {
        short: `Today • ${formatted}`,
        pill: `It's your special day — Happy Birthday, ${config.recipientName}! ✨`
      };
    }

    const hour = now.getHours();
    let timeGreeting = "Wishing you magic today";
    if (hour >= 5 && hour < 12) timeGreeting = "A bright birthday morning";
    else if (hour >= 12 && hour < 17) timeGreeting = "A sweet birthday afternoon";
    else if (hour >= 17 && hour < 22) timeGreeting = "A glowing birthday evening";
    else timeGreeting = "A starry birthday night";

    return {
      short: formatted,
      pill: `${timeGreeting} • Made for ${config.recipientName}`
    };
  }

  /* ------------------------------------------------------------------------
     Ambient Floating Particles & Delicate SVG Butterflies
     ------------------------------------------------------------------------ */
  function initAmbient() {
    if (prefersReducedMotion) return;
    const layer = document.getElementById("ambient-layer");
    if (!layer) return;

    const isMobile = window.innerWidth < 720;
    const count = isMobile ? 16 : 28;

    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      const roll = i % 4;
      const left = Math.random() * 100;
      const duration = 12 + Math.random() * 14;
      const delay = -Math.random() * duration;
      const sway = (Math.random() > 0.5 ? 1 : -1) * (18 + Math.random() * 44);

      p.className = "ambient-particle";
      p.style.left = `${left}vw`;
      p.style.setProperty("--sway", `${sway}px`);

      if (roll === 0) {
        const size = 9 + Math.random() * 9;
        p.classList.add("ambient-petal");
        p.style.width = `${size}px`;
        p.style.height = `${size * 0.72}px`;
        p.style.animation = `driftDown ${duration}s linear ${delay}s infinite`;
      } else if (roll === 1) {
        p.classList.add("ambient-heart");
        p.textContent = "♥";
        p.style.fontSize = `${10 + Math.random() * 10}px`;
        p.style.animation = `driftUp ${duration + 2}s linear ${delay}s infinite`;
      } else if (roll === 2) {
        p.classList.add("ambient-star");
        p.textContent = "✦";
        p.style.fontSize = `${9 + Math.random() * 10}px`;
        p.style.top = `${Math.random() * 96}vh`;
        p.style.animation = `twinkle ${2.8 + Math.random() * 3.5}s ease-in-out ${delay}s infinite`;
      } else {
        const size = 8 + Math.random() * 14;
        p.classList.add("ambient-orb");
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.animation = `driftUp ${duration + 4}s linear ${delay}s infinite`;
      }

      layer.appendChild(p);
    }

    // 2 delicate pastel butterflies on desktop/tablet, 1 on small mobile
    const butterflyCount = isMobile ? 1 : 2;
    const wingColors = [
      { left: "#f4b4cc", right: "#cdbaf3" },
      { left: "#f7dfb7", right: "#f3bdd2" }
    ];

    for (let b = 0; b < butterflyCount; b++) {
      const wrap = document.createElement("div");
      wrap.className = "butterfly";
      wrap.setAttribute("aria-hidden", "true");
      wrap.style.setProperty("--start-y", `${20 + b * 44}vh`);
      wrap.style.animation = `glideAcross ${26 + b * 7}s linear ${b * -11}s infinite`;

      const colors = wingColors[b % wingColors.length];
      wrap.innerHTML = `
        <svg viewBox="0 0 40 32" width="30" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g class="butterfly-wing left">
            <path d="M20 15C14 3 2 2 4 12C5 18 12 19 20 16Z" fill="${colors.left}" fill-opacity="0.78"/>
            <path d="M20 16C14 19 8 24 11 28C14 31 19 24 20 16Z" fill="${colors.left}" fill-opacity="0.62"/>
          </g>
          <g class="butterfly-wing right">
            <path d="M20 15C26 3 38 2 36 12C35 18 28 19 20 16Z" fill="${colors.right}" fill-opacity="0.78"/>
            <path d="M20 16C26 19 32 24 29 28C26 31 21 24 20 16Z" fill="${colors.right}" fill-opacity="0.62"/>
          </g>
          <ellipse cx="20" cy="16" rx="1.4" ry="7" fill="#6b5466" fill-opacity="0.55"/>
        </svg>
      `;
      document.body.appendChild(wrap);
    }
  }

  /* ------------------------------------------------------------------------
     Custom Cursor (Desktop pointer: fine only)
     ------------------------------------------------------------------------ */
  function initCustomCursor() {
    if (prefersReducedMotion) return;
    const isFinePointer =
      window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    document.body.classList.add("custom-cursor-active");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;

    window.addEventListener("mousemove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      dot.style.left = `${targetX}px`;
      dot.style.top = `${targetY}px`;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    });

    document.addEventListener("mouseleave", () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      visible = false;
    });

    const interactiveSelector = "a, button, [role='button'], input, .polaroid-card, .gift-slot, .balloon, .candle-btn";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelector)) {
        ring.classList.add("is-hovering");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelector)) {
        ring.classList.remove("is-hovering");
      }
    });

    function animateRing() {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    }
    requestAnimationFrame(animateRing);
  }

  /* ------------------------------------------------------------------------
     Global Pastel Confetti Canvas
     ------------------------------------------------------------------------ */
  const Confetti = (function () {
    let canvas = null;
    let ctx = null;
    let particles = [];
    let rafId = null;

    const palettes = {
      celebration: ["#f29ab6", "#c6aef2", "#f6d196", "#ffffff", "#f9cbd9", "#e6d8fb"],
      hearts: ["#ee7b9f", "#f9a8c4", "#ffd9e6", "#d9a466"],
      stars: ["#b497ea", "#f6d196", "#fff6da", "#f4b4cc"],
      shimmer: ["#f8d68d", "#fff6d8", "#f3a8c4", "#d6c3f6"]
    };

    function ensureCanvas() {
      if (!canvas) {
        canvas = document.getElementById("confetti-canvas");
        if (!canvas) return false;
        ctx = canvas.getContext("2d");
        resize();
        window.addEventListener("resize", resize);
      }
      return true;
    }

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawHeart(x, y, size) {
      ctx.beginPath();
      ctx.moveTo(x, y + size * 0.35);
      ctx.bezierCurveTo(x, y, x - size, y, x - size, y + size * 0.45);
      ctx.bezierCurveTo(x - size, y + size * 0.9, x, y + size * 1.2, x, y + size * 1.45);
      ctx.bezierCurveTo(x, y + size * 1.2, x + size, y + size * 0.9, x + size, y + size * 0.45);
      ctx.bezierCurveTo(x + size, y, x, y, x, y + size * 0.35);
      ctx.closePath();
      ctx.fill();
    }

    function loop() {
      if (!ctx) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.life -= 1;

        if (p.life <= 0 || p.y > window.innerHeight + 60) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = Math.min(1, p.life / 45);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.shape === "heart") {
          drawHeart(0, -p.size * 0.6, p.size * 0.65);
        } else if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }

    function burst({
      x = window.innerWidth / 2,
      y = window.innerHeight * 0.42,
      count = 65,
      theme = "celebration",
      spread = 11
    } = {}) {
      if (prefersReducedMotion || !ensureCanvas()) return;
      const colors = palettes[theme] || palettes.celebration;

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.5 + Math.random() * spread;
        const shapeRoll = Math.random();
        let shape = "rect";
        if (theme === "hearts" && shapeRoll < 0.65) shape = "heart";
        else if (shapeRoll < 0.25) shape = "circle";
        else if (shapeRoll < 0.42) shape = "heart";

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (3 + Math.random() * 4),
          gravity: 0.16 + Math.random() * 0.08,
          size: 6 + Math.random() * 7,
          color: colors[Math.floor(Math.random() * colors.length)],
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.22,
          life: 95 + Math.random() * 65,
          shape
        });
      }

      if (!rafId) rafId = requestAnimationFrame(loop);
    }

    function celebrateSides() {
      burst({ x: window.innerWidth * 0.2, y: window.innerHeight * 0.52, count: 55, spread: 10 });
      burst({ x: window.innerWidth * 0.8, y: window.innerHeight * 0.52, count: 55, spread: 10 });
      setTimeout(() => {
        burst({ x: window.innerWidth * 0.5, y: window.innerHeight * 0.35, count: 70, spread: 12 });
      }, 240);
    }

    function grandCelebration() {
      // Multi-wave cinematic festival burst
      burst({ x: window.innerWidth * 0.5, y: window.innerHeight * 0.42, count: 85, theme: "celebration", spread: 14 });
      burst({ x: window.innerWidth * 0.16, y: window.innerHeight * 0.55, count: 65, theme: "hearts", spread: 12 });
      burst({ x: window.innerWidth * 0.84, y: window.innerHeight * 0.55, count: 65, theme: "stars", spread: 12 });
      setTimeout(() => {
        burst({ x: window.innerWidth * 0.3, y: window.innerHeight * 0.28, count: 75, theme: "shimmer", spread: 12 });
        burst({ x: window.innerWidth * 0.7, y: window.innerHeight * 0.28, count: 75, theme: "hearts", spread: 12 });
      }, 340);
      setTimeout(() => {
        burst({ x: window.innerWidth * 0.5, y: window.innerHeight * 0.22, count: 95, theme: "celebration", spread: 15 });
      }, 720);
    }

    return { burst, celebrateSides, grandCelebration };
  })();

  /* ------------------------------------------------------------------------
     Audio Engine: Local MP3 + Built-in Gentle Music Box Fallback + SFX Chimes
     ------------------------------------------------------------------------ */
  const AudioEngine = (function () {
    let audioEl = null;
    let ctx = null;
    let masterGain = null;
    let musicBoxTimer = null;
    let stepIdx = 0;
    let isPlaying = false;
    let usingSynth = false;
    let sfxMuted = false;
    let volume = 0.45;
    let listeners = [];
    let beatListeners = [];

    // Gentle music-box melody in C major (frequencies in Hz, durations in beats)
    const melody = [
      [392.0, 0.7], [392.0, 0.35], [440.0, 1.0], [392.0, 1.0], [523.25, 1.0], [493.88, 1.9],
      [392.0, 0.7], [392.0, 0.35], [440.0, 1.0], [392.0, 1.0], [587.33, 1.0], [523.25, 1.9],
      [392.0, 0.7], [392.0, 0.35], [783.99, 1.0], [659.25, 1.0], [523.25, 1.0], [493.88, 1.0], [440.0, 1.6],
      [698.46, 0.7], [698.46, 0.35], [659.25, 1.0], [523.25, 1.0], [587.33, 1.0], [523.25, 2.2]
    ];

    function ensureContext() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
        masterGain = ctx.createGain();
        masterGain.gain.value = volume * 0.55;
        masterGain.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function playBoxNote(freq, durSec) {
      const c = ensureContext();
      if (!c || !masterGain) return;
      const now = c.currentTime;

      const osc = c.createOscillator();
      const overtone = c.createOscillator();
      const gain = c.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, now);

      const overtoneGain = c.createGain();
      overtoneGain.gain.value = 0.16;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.28, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + durSec * 2.1);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + durSec * 2.2);
      overtone.stop(now + durSec * 2.2);
    }

    function scheduleNextBoxNote() {
      if (!isPlaying || !usingSynth) return;
      const [freq, beats] = melody[stepIdx % melody.length];
      const beatMs = 470;
      const durMs = beats * beatMs;
      playBoxNote(freq, durMs / 1000);
      if (beats >= 1.0) {
        beatListeners.forEach((fn) => fn(stepIdx, freq, beats));
      }
      stepIdx += 1;
      musicBoxTimer = setTimeout(scheduleNextBoxNote, durMs);
    }

    function notify() {
      listeners.forEach((fn) => fn({ isPlaying, usingSynth, volume, sfxMuted }));
    }

    function init(musicConfig) {
      volume = typeof musicConfig.defaultVolume === "number" ? musicConfig.defaultVolume : 0.45;
      audioEl = new Audio();
      audioEl.src = musicConfig.src;
      audioEl.loop = true;
      audioEl.preload = "none";
      audioEl.volume = volume;
      audioEl.addEventListener("error", () => {
        if (isPlaying && !usingSynth) {
          startSynthFallback();
        }
      });
    }

    function startSynthFallback() {
      usingSynth = true;
      isPlaying = true;
      ensureContext();
      clearTimeout(musicBoxTimer);
      scheduleNextBoxNote();
      notify();
    }

    function play() {
      if (isPlaying) return;
      ensureContext();

      if (usingSynth || !audioEl) {
        startSynthFallback();
        return;
      }

      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            isPlaying = true;
            usingSynth = false;
            notify();
          })
          .catch(() => {
            // If no local MP3 exists yet or playback fails, gracefully play built-in music box
            startSynthFallback();
            showToast("Playing built-in gentle music box melody ♫");
          });
      } else {
        startSynthFallback();
      }
    }

    function pause() {
      isPlaying = false;
      clearTimeout(musicBoxTimer);
      if (audioEl) {
        try {
          audioEl.pause();
        } catch (err) {
          // ignore
        }
      }
      notify();
    }

    function toggle() {
      if (isPlaying) pause();
      else play();
    }

    function setVolume(val) {
      volume = Math.max(0, Math.min(1, Number(val)));
      if (audioEl) audioEl.volume = volume;
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(volume * 0.55, ctx.currentTime, 0.04);
      }
      notify();
    }

    function toggleSfx() {
      sfxMuted = !sfxMuted;
      notify();
      return sfxMuted;
    }

    function playSfx(type = "sparkle") {
      if (sfxMuted) return;
      const c = ensureContext();
      if (!c) return;
      const now = c.currentTime;
      const vol = Math.max(0.08, volume * 0.35);

      const tone = (freq, startOffset, dur, wave = "sine", peak = vol) => {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + startOffset);
        g.gain.setValueAtTime(0.0001, now + startOffset);
        g.gain.exponentialRampToValueAtTime(peak, now + startOffset + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + dur + 0.02);
      };

      if (type === "sparkle") {
        tone(784, 0, 0.25, "sine", vol * 0.7);
        tone(988, 0.06, 0.3, "sine", vol * 0.65);
        tone(1175, 0.12, 0.38, "sine", vol * 0.6);
      } else if (type === "chime") {
        tone(523.25, 0, 0.32, "sine", vol * 0.75);
        tone(659.25, 0.08, 0.35, "sine", vol * 0.75);
        tone(783.99, 0.16, 0.48, "sine", vol * 0.8);
      } else if (type === "pop") {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);
        g.gain.setValueAtTime(vol * 0.85, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === "blow") {
        tone(320, 0, 0.22, "triangle", vol * 0.4);
        tone(587.33, 0.07, 0.3, "sine", vol * 0.5);
      } else if (type === "open") {
        tone(440, 0, 0.3, "sine", vol * 0.6);
        tone(554.37, 0.09, 0.35, "sine", vol * 0.6);
        tone(659.25, 0.18, 0.45, "sine", vol * 0.65);
        tone(880, 0.27, 0.55, "sine", vol * 0.65);
      } else if (type === "soft") {
        tone(392, 0, 0.2, "sine", vol * 0.45);
        tone(349.23, 0.1, 0.26, "sine", vol * 0.4);
      } else if (type === "bell") {
        // Serene harmonic brass temple bell
        tone(528, 0, 2.2, "sine", vol * 0.72);
        tone(1056, 0, 1.4, "sine", vol * 0.28);
        tone(1584, 0, 0.9, "triangle", vol * 0.12);
      } else if (type === "drumroll") {
        tone(330, 0, 0.14, "sine", vol * 0.35);
        tone(392, 0.12, 0.14, "sine", vol * 0.4);
        tone(493.88, 0.24, 0.16, "sine", vol * 0.45);
        tone(587.33, 0.36, 0.22, "sine", vol * 0.5);
      }
    }

    function subscribe(fn) {
      listeners.push(fn);
    }

    function onBeat(fn) {
      beatListeners.push(fn);
    }

    function getState() {
      return { isPlaying, usingSynth, volume, sfxMuted };
    }

    return { init, play, pause, toggle, setVolume, toggleSfx, playSfx, subscribe, onBeat, getState };
  })();

  /* ------------------------------------------------------------------------
     Smooth 3D Pointer Parallax & Card Tilt Engine (Zero External Dependencies)
     ------------------------------------------------------------------------ */
  function initParallax3D() {
    if (prefersReducedMotion) return;
    const isFine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    const ambient = document.getElementById("ambient-layer");
    let targetX = 0;
    let targetY = 0;
    let currX = 0;
    let currY = 0;

    window.addEventListener("mousemove", (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;

      const card = e.target.closest(".tilt-3d, .gift-slot, .deity-card");
      if (card) {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--rx", `${(-py * 8).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(px * 9).toFixed(2)}deg`);
      }
    }, { passive: true });

    document.addEventListener("mouseout", (e) => {
      const card = e.target.closest(".tilt-3d, .gift-slot, .deity-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      }
    });

    function tickParallax() {
      currX += (targetX - currX) * 0.06;
      currY += (targetY - currY) * 0.06;
      if (ambient) {
        ambient.style.transform = `translate3d(${(-currX * 14).toFixed(2)}px, ${(-currY * 10).toFixed(2)}px, 0)`;
      }
      requestAnimationFrame(tickParallax);
    }
    requestAnimationFrame(tickParallax);
  }

  window.BirthdayUtils = {
    prefersReducedMotion,
    showToast,
    getDateGreeting,
    initAmbient,
    initCustomCursor,
    initParallax3D,
    Confetti,
    AudioEngine
  };
})();

