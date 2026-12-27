/* ==========================================================================
   INTERACTIONS.JS — Enhanced Cake, Kawaii Jar, Realistic Gifts, Personal Quiz,
                     Metallic Scratch Card, Letter & Grand Festival Fireworks
   ========================================================================== */

(function () {
  const { Confetti, AudioEngine, prefersReducedMotion, showToast } = window.BirthdayUtils;

  /* ------------------------------------------------------------------------
     Shared Inline SVG Illustrations (Zero External Broken Assets)
     ------------------------------------------------------------------------ */
  const KAWAII_CHARACTERS = [
    {
      name: "Blush Teddy",
      mood: "Sending you a warm bear hug!",
      anim: "is-bounce",
      svg: `
        <svg viewBox="0 0 110 110" width="96" height="96" aria-hidden="true">
          <circle cx="30" cy="30" r="14" fill="#e8c3a8"/>
          <circle cx="30" cy="30" r="8" fill="#f9d3de"/>
          <circle cx="80" cy="30" r="14" fill="#e8c3a8"/>
          <circle cx="80" cy="30" r="8" fill="#f9d3de"/>
          <ellipse cx="55" cy="60" rx="34" ry="30" fill="#f1d3bd"/>
          <ellipse cx="55" cy="66" rx="14" ry="11" fill="#fff6ef"/>
          <circle cx="42" cy="54" r="4" fill="#4e3540"/>
          <circle cx="43.5" cy="52.5" r="1.4" fill="#fff"/>
          <circle cx="68" cy="54" r="4" fill="#4e3540"/>
          <circle cx="69.5" cy="52.5" r="1.4" fill="#fff"/>
          <ellipse cx="33" cy="62" rx="6" ry="3.5" fill="#f4a4be" opacity="0.65"/>
          <ellipse cx="77" cy="62" rx="6" ry="3.5" fill="#f4a4be" opacity="0.65"/>
          <ellipse cx="55" cy="62" rx="4.2" ry="3" fill="#6b4450"/>
          <path d="M50 67Q55 72 60 67" stroke="#6b4450" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M47 90C44 84 49 81 55 86C61 81 66 84 63 90C60 94 55 97 55 97C55 97 50 94 47 90Z" fill="#e97da1"/>
          <g class="kawaii-paw">
            <circle cx="89" cy="70" r="9" fill="#e8c3a8"/>
            <circle cx="89" cy="70" r="4.5" fill="#f9d3de"/>
          </g>
        </svg>`
    },
    {
      name: "Dreamy Bunny",
      mood: "Hopping by with extra smiles!",
      anim: "is-hop",
      svg: `
        <svg viewBox="0 0 110 110" width="96" height="96" aria-hidden="true">
          <g class="kawaii-ear-left">
            <ellipse cx="38" cy="27" rx="10" ry="22" transform="rotate(-10 38 27)" fill="#fff5f8" stroke="#f2d6e0" stroke-width="2"/>
            <ellipse cx="38" cy="28" rx="5" ry="14" transform="rotate(-10 38 28)" fill="#f8c6d8"/>
          </g>
          <g class="kawaii-ear-right">
            <ellipse cx="72" cy="27" rx="10" ry="22" transform="rotate(10 72 27)" fill="#fff5f8" stroke="#f2d6e0" stroke-width="2"/>
            <ellipse cx="72" cy="28" rx="5" ry="14" transform="rotate(10 72 28)" fill="#f8c6d8"/>
          </g>
          <ellipse cx="55" cy="67" rx="32" ry="27" fill="#fff9fb" stroke="#f2d6e0" stroke-width="2"/>
          <path d="M39 60Q43 55 47 60" stroke="#4e3540" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M63 60Q67 55 71 60" stroke="#4e3540" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <ellipse cx="33" cy="69" rx="6.5" ry="3.8" fill="#f7aec6" opacity="0.72"/>
          <ellipse cx="77" cy="69" rx="6.5" ry="3.8" fill="#f7aec6" opacity="0.72"/>
          <polygon points="55,67 51,63 59,63" fill="#ee8fab"/>
          <path d="M49 71Q55 77 61 71" stroke="#6b4450" stroke-width="2.1" fill="none" stroke-linecap="round"/>
          <circle cx="84" cy="46" r="4" fill="#f6d18a"/>
        </svg>`
    },
    {
      name: "Cream Kitten",
      mood: "Purring a happy little reminder!",
      anim: "is-sway",
      svg: `
        <svg viewBox="0 0 110 110" width="96" height="96" aria-hidden="true">
          <polygon points="27,48 33,20 50,38" fill="#fff3e4" stroke="#ecd6be" stroke-width="2"/>
          <polygon points="32,43 35,27 45,38" fill="#f8cbd9"/>
          <polygon points="83,48 77,20 60,38" fill="#fff3e4" stroke="#ecd6be" stroke-width="2"/>
          <polygon points="78,43 75,27 65,38" fill="#f8cbd9"/>
          <ellipse cx="55" cy="64" rx="34" ry="29" fill="#fff6eb" stroke="#ecd6be" stroke-width="2"/>
          <circle cx="42" cy="59" r="4" fill="#4d3540"/>
          <circle cx="43.5" cy="57.5" r="1.4" fill="#fff"/>
          <circle cx="68" cy="59" r="4" fill="#4d3540"/>
          <circle cx="69.5" cy="57.5" r="1.4" fill="#fff"/>
          <ellipse cx="32" cy="67" rx="6" ry="3.4" fill="#f5abc2" opacity="0.68"/>
          <ellipse cx="78" cy="67" rx="6" ry="3.4" fill="#f5abc2" opacity="0.68"/>
          <path d="M51 66L55 69L59 66" stroke="#6b4450" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M47 71Q51 75 55 70Q59 75 63 71" stroke="#6b4450" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M18 63L30 65M18 71L30 69M92 63L80 65M92 71L80 69" stroke="#bfa18a" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M51 31L55 24L59 31L55 34Z" fill="#f4cb7e"/>
        </svg>`
    },
    {
      name: "Sunny Puppy",
      mood: "Cheering loudly for you today!",
      anim: "is-bounce",
      svg: `
        <svg viewBox="0 0 110 110" width="96" height="96" aria-hidden="true">
          <ellipse cx="24" cy="62" rx="11" ry="20" transform="rotate(14 24 62)" fill="#d8b08e"/>
          <ellipse cx="86" cy="62" rx="11" ry="20" transform="rotate(-14 86 62)" fill="#d8b08e"/>
          <ellipse cx="55" cy="62" rx="33" ry="29" fill="#fae8d4"/>
          <ellipse cx="55" cy="70" rx="16" ry="12" fill="#fffaf3"/>
          <circle cx="42" cy="56" r="4.2" fill="#4b323d"/>
          <circle cx="43.5" cy="54.3" r="1.5" fill="#fff"/>
          <circle cx="68" cy="56" r="4.2" fill="#4b323d"/>
          <circle cx="69.5" cy="54.3" r="1.5" fill="#fff"/>
          <ellipse cx="32" cy="65" rx="6" ry="3.5" fill="#f6a7bf" opacity="0.65"/>
          <ellipse cx="78" cy="65" rx="6" ry="3.5" fill="#f6a7bf" opacity="0.65"/>
          <ellipse cx="55" cy="65" rx="5" ry="3.6" fill="#593842"/>
          <path d="M49 71Q55 77 61 71" stroke="#593842" stroke-width="2.1" fill="none" stroke-linecap="round"/>
          <ellipse cx="55" cy="75" rx="3.4" ry="4.2" fill="#ee84a5"/>
          <rect x="38" y="31" width="34" height="6" rx="3" fill="#c3a9f0"/>
          <circle cx="55" cy="27" r="5" fill="#f5d18c"/>
        </svg>`
    },
    {
      name: "Starlight Cloud",
      mood: "Floating by with sweet wishes!",
      anim: "is-float",
      svg: `
        <svg viewBox="0 0 110 110" width="96" height="96" aria-hidden="true">
          <path d="M26 74C16 74 11 65 16 56C19 50 25 49 28 49C31 35 45 27 59 32C66 25 81 28 84 40C94 42 99 52 95 62C92 70 84 74 75 74Z" fill="#f7f2ff" stroke="#dfd2f7" stroke-width="2.5"/>
          <circle cx="44" cy="57" r="3.8" fill="#523b59"/>
          <circle cx="45.2" cy="55.7" r="1.3" fill="#fff"/>
          <circle cx="68" cy="57" r="3.8" fill="#523b59"/>
          <circle cx="69.2" cy="55.7" r="1.3" fill="#fff"/>
          <ellipse cx="35" cy="64" rx="6" ry="3.2" fill="#f6aec6" opacity="0.72"/>
          <ellipse cx="77" cy="64" rx="6" ry="3.2" fill="#f6aec6" opacity="0.72"/>
          <path d="M50 64Q56 70 62 64" stroke="#6c4d73" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M24 27L26 32L31 34L26 36L24 41L22 36L17 34L22 32Z" fill="#f4cb7e"/>
          <path d="M87 22L88.5 26L92.5 27.5L88.5 29L87 33L85.5 29L81.5 27.5L85.5 26Z" fill="#f197b5"/>
        </svg>`
    }
  ];

  const GIFT_ILLUSTRATIONS = {
    hearts: `
      <svg class="gift-reveal-art" viewBox="0 0 120 90" width="110" height="82" aria-hidden="true">
        <circle cx="60" cy="46" r="34" fill="#fde6ee"/>
        <path d="M60 72C60 72 34 55 34 38C34 29 41 23 49 23C54 23 58 26 60 30C62 26 66 23 71 23C79 23 86 29 86 38C86 55 60 72 60 72Z" fill="url(#gHeartGrad)"/>
        <path d="M25 22L27 27L32 29L27 31L25 36L23 31L18 29L23 27Z" fill="#e6b06c"/>
        <path d="M96 18L98 22L102 24L98 26L96 30L94 26L90 24L94 22Z" fill="#b59be8"/>
        <defs>
          <linearGradient id="gHeartGrad" x1="34" y1="23" x2="86" y2="72">
            <stop offset="0%" stop-color="#f69cb8"/>
            <stop offset="100%" stop-color="#d25d86"/>
          </linearGradient>
        </defs>
      </svg>`,
    stars: `
      <svg class="gift-reveal-art" viewBox="0 0 120 90" width="110" height="82" aria-hidden="true">
        <circle cx="60" cy="45" r="34" fill="#efe7fc"/>
        <path d="M60 14L68 35L90 37L73 51L78 73L60 61L42 73L47 51L30 37L52 35Z" fill="url(#gStarGrad)"/>
        <circle cx="25" cy="30" r="4" fill="#f4a4c0"/>
        <circle cx="96" cy="60" r="4.5" fill="#efc57c"/>
        <defs>
          <linearGradient id="gStarGrad" x1="30" y1="14" x2="90" y2="73">
            <stop offset="0%" stop-color="#cbb4f7"/>
            <stop offset="100%" stop-color="#8b6cc9"/>
          </linearGradient>
        </defs>
      </svg>`,
    shimmer: `
      <svg class="gift-reveal-art" viewBox="0 0 120 90" width="110" height="82" aria-hidden="true">
        <circle cx="60" cy="45" r="34" fill="#fdf0d9"/>
        <rect x="26" y="29" width="68" height="42" rx="8" fill="#fffaf0" stroke="#dda862" stroke-width="2.5"/>
        <path d="M27 32L60 54L93 32" fill="none" stroke="#dda862" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="60" cy="51" r="10" fill="#e5789c"/>
        <path d="M60 56C60 56 54 52.2 54 49C54 47.4 55.3 46.2 56.8 46.2C58 46.2 59.3 47 60 48.2C60.7 47 62 46.2 63.2 46.2C64.7 46.2 66 47.4 66 49C66 52.2 60 56 60 56Z" fill="#fff"/>
        <path d="M98 18L100 23L105 25L100 27L98 32L96 27L91 25L96 23Z" fill="#e6b06c"/>
      </svg>`
  };

  /* ------------------------------------------------------------------------
     SCREEN 3: Cinematic Birthday Cake & Candle Celebration
     ------------------------------------------------------------------------ */
  function initCake(config) {
    const candlesWrap = document.getElementById("cake-candles");
    const statusEl = document.getElementById("candle-status");
    const wishBanner = document.getElementById("wish-banner");
    const replayBtn = document.getElementById("replay-cake-btn");
    const balloonField = document.getElementById("balloon-field");
    const stageEl = document.getElementById("celebration-stage");
    const cakeScene = document.getElementById("cake-scene");
    const sparkleLayer = document.getElementById("cake-sparkle-layer");
    const heroOverlay = document.getElementById("celebration-hero-text");
    const garland = document.getElementById("celebration-garland");
    if (!candlesWrap) return;

    const total = (config.celebration && config.celebration.candleCount) || 5;
    let extinguished = 0;

    function updateStatus() {
      if (statusEl) {
        statusEl.textContent =
          extinguished === total
            ? `All ${total} candles blown out — happy birthday! 🎉`
            : `Tap each flame to blow out: ${extinguished} / ${total}`;
      }
    }

    function spawnSmokeTrail(candleBtn) {
      const wrap = candleBtn.querySelector(".flame-wrap");
      if (!wrap) return;
      for (let s = 0; s < 5; s++) {
        const puff = document.createElement("span");
        puff.className = "smoke-particle";
        puff.style.left = `${6 + Math.random() * 8}px`;
        puff.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 28}px`);
        puff.style.animationDelay = `${s * 0.14}s`;
        wrap.appendChild(puff);
        setTimeout(() => puff.remove(), 1700);
      }
    }

    function triggerCakeSparkles() {
      if (!sparkleLayer || prefersReducedMotion) return;
      sparkleLayer.innerHTML = "";
      const icons = ["✦", "✧", "♥", "★", "✨"];
      for (let i = 0; i < 20; i++) {
        const sp = document.createElement("span");
        sp.className = "cake-magic-spark";
        sp.textContent = icons[i % icons.length];
        sp.style.left = `${8 + Math.random() * 84}%`;
        sp.style.bottom = `${10 + Math.random() * 48}%`;
        sp.style.fontSize = `${0.85 + Math.random() * 0.9}rem`;
        sp.style.setProperty("--sx", `${(Math.random() - 0.5) * 90}px`);
        sp.style.animationDelay = `${Math.random() * 1.4}s`;
        sparkleLayer.appendChild(sp);
      }
    }

    function triggerCinematicCelebration() {
      if (stageEl) stageEl.classList.add("is-celebrating");
      if (cakeScene) cakeScene.classList.add("is-glowing");
      if (garland) garland.classList.add("is-visible");
      if (heroOverlay) heroOverlay.classList.add("is-visible");
      if (wishBanner) wishBanner.classList.add("is-visible");

      triggerCakeSparkles();
      AudioEngine.playSfx("open");
      Confetti.grandCelebration();

      // Re-inflate any popped balloons for a lively celebration backdrop
      if (balloonField) {
        balloonField.querySelectorAll(".balloon").forEach((b) => b.classList.remove("is-popped"));
      }
    }

    function clearCelebrationState() {
      if (stageEl) stageEl.classList.remove("is-celebrating");
      if (cakeScene) cakeScene.classList.remove("is-glowing");
      if (garland) garland.classList.remove("is-visible");
      if (heroOverlay) heroOverlay.classList.remove("is-visible");
      if (wishBanner) wishBanner.classList.remove("is-visible");
      if (sparkleLayer) sparkleLayer.innerHTML = "";
    }

    function buildCandles() {
      candlesWrap.innerHTML = "";
      extinguished = 0;
      clearCelebrationState();

      for (let i = 0; i < total; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "candle-btn";
        btn.setAttribute("aria-label", `Blow out candle ${i + 1}`);
        btn.innerHTML = `
          <span class="flame-wrap" aria-hidden="true">
            <span class="flame-glow"></span>
            <span class="flame"></span>
          </span>
          <span class="candle-wick" aria-hidden="true"></span>
          <span class="candle-body" aria-hidden="true"></span>
        `;

        btn.addEventListener("click", () => {
          if (btn.classList.contains("is-out")) return;
          btn.classList.add("is-out");
          spawnSmokeTrail(btn);
          extinguished += 1;
          AudioEngine.playSfx("blow");

          const rect = btn.getBoundingClientRect();
          Confetti.burst({
            x: rect.left + rect.width / 2,
            y: rect.top + 14,
            count: 16,
            theme: "shimmer",
            spread: 5.5
          });

          updateStatus();

          if (extinguished === total) {
            setTimeout(triggerCinematicCelebration, 320);
          }
        });

        candlesWrap.appendChild(btn);
      }

      updateStatus();
    }

    if (balloonField) {
      balloonField.querySelectorAll(".balloon").forEach((balloon) => {
        balloon.addEventListener("click", () => {
          if (balloon.classList.contains("is-popped")) return;
          const rect = balloon.getBoundingClientRect();
          balloon.classList.add("is-popped");
          AudioEngine.playSfx("pop");
          Confetti.burst({
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
            count: 24,
            theme: "celebration",
            spread: 7
          });
        });
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        buildCandles();
        if (balloonField) {
          balloonField.querySelectorAll(".balloon").forEach((b) => b.classList.remove("is-popped"));
        }
        AudioEngine.playSfx("sparkle");
        showToast("Candles relit — make another wish! 🕯️");
      });
    }

    buildCandles();
  }

  /* ------------------------------------------------------------------------
     SCREEN 5: The Happiness Jar + Randomized Kawaii Animated Characters
     ------------------------------------------------------------------------ */
  function initJar(config) {
    const notes = (config.jar && config.jar.notes) || [];
    const jarBtn = document.getElementById("happiness-jar-btn");
    const pileEl = document.getElementById("jar-notes-pile");
    const pullBtn = document.getElementById("pull-note-btn");
    const prevBtn = document.getElementById("prev-note-btn");
    const parchmentEl = document.getElementById("note-parchment");
    const badgeEl = document.getElementById("note-badge");
    const quoteEl = document.getElementById("note-quote");
    const countEl = document.getElementById("jar-count");
    const charStage = document.getElementById("kawaii-character-stage");
    const charName = document.getElementById("kawaii-character-name");

    if (!jarBtn || !notes.length) return;

    const noteColors = [
      "#ffd9e6", "#e6d8fb", "#fcecc9", "#ffe7dc", "#f7c7da", "#d7c9f7", "#fff1c7"
    ];
    if (pileEl) {
      pileEl.innerHTML = "";
      for (let i = 0; i < 18; i++) {
        const chip = document.createElement("span");
        chip.className = "jar-tiny-note";
        const row = Math.floor(i / 4);
        const col = i % 4;
        chip.style.left = `${14 + col * 38 + (Math.random() * 14 - 7)}px`;
        chip.style.bottom = `${10 + row * 26 + (Math.random() * 10 - 5)}px`;
        chip.style.background = noteColors[i % noteColors.length];
        chip.style.setProperty("--r", `${Math.random() * 34 - 17}deg`);
        chip.style.animationDelay = `${Math.random() * 2}s`;
        pileEl.appendChild(chip);
      }
    }

    let pool = [];
    let lastCharIdx = -1;
    let discovered = new Set();
    let history = [];
    let historyPos = -1;

    function refillPool() {
      pool = notes.map((_, i) => i);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }

    function pickRandomCharacter() {
      let cIdx = Math.floor(Math.random() * KAWAII_CHARACTERS.length);
      if (cIdx === lastCharIdx) cIdx = (cIdx + 1) % KAWAII_CHARACTERS.length;
      lastCharIdx = cIdx;
      return cIdx;
    }

    function renderEntry(entry, label) {
      if (!quoteEl || !parchmentEl) return;
      const char = KAWAII_CHARACTERS[entry.charIdx];

      quoteEl.textContent = `“${notes[entry.noteIdx]}”`;
      if (badgeEl) badgeEl.textContent = label || `Note #${entry.noteIdx + 1}`;
      if (countEl) countEl.textContent = `Notes discovered: ${discovered.size} / ${notes.length}`;
      if (prevBtn) prevBtn.disabled = historyPos <= 0;

      if (charStage && char) {
        charStage.innerHTML = `
          <div class="kawaii-figure ${char.anim}">
            <span class="kawaii-spark k1" aria-hidden="true">♥</span>
            <span class="kawaii-spark k2" aria-hidden="true">✦</span>
            <span class="kawaii-spark k3" aria-hidden="true">✧</span>
            ${char.svg}
          </div>
        `;
      }
      if (charName && char) {
        charName.textContent = `${char.name} • ${char.mood}`;
      }

      parchmentEl.classList.remove("is-revealing");
      void parchmentEl.offsetWidth;
      parchmentEl.classList.add("is-revealing");
    }

    // Seed initial cute mascot right away
    if (charStage) {
      const initialChar = KAWAII_CHARACTERS[0];
      charStage.innerHTML = `<div class="kawaii-figure ${initialChar.anim}">${initialChar.svg}</div>`;
      if (charName) charName.textContent = "Tap the jar to meet all 5 cute buddies!";
    }

    let isDrawingJar = false;

    function pullNote() {
      if (isDrawingJar) return;
      isDrawingJar = true;
      if (pool.length === 0) refillPool();
      const noteIdx = pool.pop();
      const charIdx = pickRandomCharacter();
      const entry = { noteIdx, charIdx };

      discovered.add(noteIdx);
      history.push(entry);
      historyPos = history.length - 1;

      jarBtn.classList.remove("is-shaking");
      void jarBtn.offsetWidth;
      jarBtn.classList.add("is-shaking", "is-glowing-jar");
      if (pullBtn) pullBtn.disabled = true;

      // Stage 1: Suspense shake + soft ascending chime + mystery orb preview
      AudioEngine.playSfx("drumroll");
      if (badgeEl) badgeEl.textContent = "Magic swirling inside...";
      if (charName) charName.textContent = "Opening a mystery toy & message...";
      if (charStage) {
        charStage.innerHTML = `<div class="mystery-orb" aria-hidden="true"><span>✨</span></div>`;
      }
      if (quoteEl) {
        quoteEl.textContent = "Hold on... something sweet is floating out for you.";
      }

      const rect = jarBtn.getBoundingClientRect();
      Confetti.burst({
        x: rect.left + rect.width / 2,
        y: rect.top + 36,
        count: 14,
        theme: "shimmer",
        spread: 4.5
      });

      // Stage 2: Ta-da reveal!
      setTimeout(() => {
        jarBtn.classList.remove("is-glowing-jar");
        AudioEngine.playSfx("open");
        Confetti.burst({
          x: rect.left + rect.width / 2,
          y: rect.top + 18,
          count: 34,
          theme: "hearts",
          spread: 7.5
        });
        renderEntry(entry, `Surprise Toy & Note #${history.length}`);
        if (pullBtn) pullBtn.disabled = false;
        isDrawingJar = false;
      }, 780);
    }

    jarBtn.addEventListener("click", pullNote);
    if (pullBtn) pullBtn.addEventListener("click", pullNote);
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (historyPos <= 0) return;
        historyPos -= 1;
        renderEntry(history[historyPos], `Previous Note #${historyPos + 1}`);
      });
    }

    if (countEl) countEl.textContent = `Notes waiting inside: ${notes.length}`;
  }

  /* ------------------------------------------------------------------------
     SCREEN 6: Realistic Mystery Gift Boxes With Flying Burst Icons
     ------------------------------------------------------------------------ */
  function spawnGiftBurstIcons(slot, effect) {
    const sets = {
      hearts: ["💗", "💕", "💖", "🌸", "✨"],
      stars: ["⭐", "✦", "🌟", "💫", "💜"],
      shimmer: ["✨", "🎀", "💛", "👑", "🎂"]
    };
    const glyphs = sets[effect] || sets.hearts;
    const box = slot.querySelector(".gift-box");
    if (!box) return;

    for (let i = 0; i < 8; i++) {
      const el = document.createElement("span");
      el.className = "gift-fly-icon";
      el.textContent = glyphs[i % glyphs.length];
      el.style.setProperty("--gx", `${(Math.random() - 0.5) * 140}px`);
      el.style.setProperty("--gy", `${-65 - Math.random() * 85}px`);
      el.style.setProperty("--gr", `${(Math.random() - 0.5) * 50}deg`);
      el.style.animationDelay = `${i * 0.04}s`;
      box.appendChild(el);
      setTimeout(() => el.remove(), 1300);
    }
  }

  function initGifts(config) {
    const grid = document.getElementById("gifts-grid");
    const revealBox = document.getElementById("gift-reveal-box");
    const counterEl = document.getElementById("gifts-counter");
    const modal = document.getElementById("gift-modal");
    const modalInner = document.getElementById("gift-modal-inner");
    const modalClose = document.getElementById("gift-modal-close");
    if (!grid || !revealBox) return;

    const gifts = config.gifts || [];
    const opened = new Set();

    function updateCounter() {
      if (counterEl) {
        counterEl.textContent =
          opened.size === gifts.length
            ? `All ${gifts.length} surprises unwrapped! ✨`
            : `Gifts unwrapped: ${opened.size} / ${gifts.length}`;
      }
    }

    function closeGiftModal() {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function openCinematicGiftModal(gift) {
      if (!modal || !modalInner) {
        showGiftContent(gift);
        return;
      }

      const illustration = GIFT_ILLUSTRATIONS[gift.effect] || GIFT_ILLUSTRATIONS.hearts;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";

      // Suspense phase before grand reveal
      modalInner.innerHTML = `
        <div class="gift-suspense-stage">
          <div class="gift-suspense-orb"><span>🎁</span></div>
          <p class="hand-note" style="margin-top:0.8rem;">Untying the golden ribbon...</p>
        </div>
      `;
      AudioEngine.playSfx("drumroll");

      setTimeout(() => {
        AudioEngine.playSfx("open");
        Confetti.grandCelebration();

        if (Array.isArray(gift.compliments)) {
          // Unique Experience 2: Interactive 3D Compliment Card Deck
          let cardIdx = 0;
          const renderDeck = () => {
            const line = gift.compliments[cardIdx];
            modalInner.innerHTML = `
              <div class="gift-cinematic-content">
                <div class="gift-reveal-art-wrap">${illustration}</div>
                <div class="gift-tag">${gift.tag} • Interactive Deck</div>
                <h3 class="gift-reveal-heading">${gift.heading}</h3>
                <button type="button" class="compliment-deck-card" id="deck-flip-btn" aria-label="Tap for next compliment">
                  <span class="deck-counter">${cardIdx + 1} / ${gift.compliments.length}</span>
                  <p class="deck-quote">“${line}”</p>
                  <small class="deck-hint">Tap card to reveal next reminder →</small>
                </button>
              </div>
            `;
            const deckBtn = modalInner.querySelector("#deck-flip-btn");
            if (deckBtn) {
              deckBtn.addEventListener("click", () => {
                cardIdx = (cardIdx + 1) % gift.compliments.length;
                AudioEngine.playSfx("sparkle");
                renderDeck();
              });
            }
          };
          renderDeck();
        } else if (gift.effect === "shimmer") {
          // Unique Experience 3: Sacred Wish Diya Token + Hidden Blessing
          modalInner.innerHTML = `
            <div class="gift-cinematic-content">
              <div class="gift-reveal-art-wrap">${illustration}</div>
              <div class="gift-tag">${gift.tag} • Golden Keepsake</div>
              <h3 class="gift-reveal-heading">${gift.heading}</h3>
              <p class="lead-copy" style="margin:0 auto 1.2rem;">${gift.body}</p>
              <button type="button" class="btn-secondary" id="gift-wish-spark-btn">
                🪔 Send a Silent Wish &amp; Golden Sparkles
              </button>
            </div>
          `;
          const wishBtn = modalInner.querySelector("#gift-wish-spark-btn");
          if (wishBtn) {
            wishBtn.addEventListener("click", () => {
              AudioEngine.playSfx("bell");
              Confetti.burst({ x: window.innerWidth / 2, y: window.innerHeight * 0.45, count: 55, theme: "shimmer", spread: 11 });
              wishBtn.textContent = "✨ Wish sent with warmth & grace!";
              wishBtn.disabled = true;
            });
          }
        } else {
          // Unique Experience 1: Heartfelt Blessing Scroll
          modalInner.innerHTML = `
            <div class="gift-cinematic-content">
              <div class="gift-reveal-art-wrap">${illustration}</div>
              <div class="gift-tag">${gift.tag} • Heartfelt Scroll</div>
              <h3 class="gift-reveal-heading">${gift.heading}</h3>
              <div class="gift-scroll-sheet">
                <p>${gift.body}</p>
              </div>
            </div>
          `;
        }
      }, 650);
    }

    if (modalClose) modalClose.addEventListener("click", closeGiftModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeGiftModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
        closeGiftModal();
      }
    });

    function showGiftContent(gift) {
      const illustration = GIFT_ILLUSTRATIONS[gift.effect] || GIFT_ILLUSTRATIONS.hearts;
      let inner = `
        <div class="gift-reveal-art-wrap">${illustration}</div>
        <div class="gift-tag">${gift.tag}</div>
        <h3 class="gift-reveal-heading">${gift.heading}</h3>
      `;

      if (Array.isArray(gift.compliments)) {
        inner += `<div class="compliments-grid">`;
        gift.compliments.forEach((line, idx) => {
          inner += `<span class="compliment-chip" style="animation-delay:${idx * 0.08}s">✦ ${line}</span>`;
        });
        inner += `</div>`;
      } else {
        inner += `<p class="lead-copy" style="margin:0 auto">${gift.body}</p>`;
      }

      revealBox.innerHTML = inner;
      revealBox.classList.remove("is-visible");
      void revealBox.offsetWidth;
      revealBox.classList.add("is-visible");
    }

    grid.innerHTML = "";
    gifts.forEach((gift) => {
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "gift-slot tilt-3d";
      slot.dataset.theme = gift.theme || "blush";
      slot.dataset.effect = gift.effect || "hearts";
      slot.setAttribute("aria-label", `Open ${gift.tag}: ${gift.title}`);

      slot.innerHTML = `
        <span class="gift-tag">${gift.tag}</span>
        <div class="gift-box" aria-hidden="true">
          <div class="gift-glow"></div>
          <div class="gift-light-beam"></div>
          <div class="gift-lid">
            <div class="gift-bow">
              <span class="bow-knot"></span>
            </div>
          </div>
          <div class="gift-base">
            <span class="gift-wrap-pattern"></span>
            <span class="gift-ribbon-v"></span>
            <span class="gift-ribbon-h"></span>
            <span class="gift-gloss"></span>
          </div>
        </div>
        <h3 class="gift-title">${gift.title}</h3>
        <span class="gift-status">Tap for cinematic reveal ✨</span>
      `;

      slot.addEventListener("click", () => {
        const firstTime = !opened.has(gift.id);
        opened.add(gift.id);
        slot.classList.add("is-opened");
        const status = slot.querySelector(".gift-status");
        if (status) status.textContent = "Unwrapped • Tap to replay reveal";

        spawnGiftBurstIcons(slot, gift.effect);
        showGiftContent(gift);
        updateCounter();
        openCinematicGiftModal(gift);

        if (firstTime) {
          const rect = slot.getBoundingClientRect();
          Confetti.burst({
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height * 0.36,
            count: 30,
            theme: gift.effect || "celebration",
            spread: 8
          });
        }
      });

      grid.appendChild(slot);
    });

    updateCounter();
  }

  /* ------------------------------------------------------------------------
     SCREEN 7: Personal Interactive Birthday Quiz + Tailored Gift Recs
     ------------------------------------------------------------------------ */
  function initQuiz(config) {
    const container = document.getElementById("quiz-body");
    const stepEl = document.getElementById("quiz-step-label");
    const scoreEl = document.getElementById("quiz-score-label");
    const barFill = document.getElementById("quiz-bar-fill");
    if (!container || !config.quiz || !config.quiz.questions) return;

    const questions = config.quiz.questions;
    const letters = ["A", "B", "C", "D"];
    let idx = 0;
    let selections = [];

    function renderQuestion() {
      const q = questions[idx];
      if (stepEl) stepEl.textContent = `Question ${idx + 1} of ${questions.length}`;
      if (scoreEl) scoreEl.textContent = `${selections.length} chosen`;
      if (barFill) barFill.style.width = `${((idx + 1) / questions.length) * 100}%`;

      container.innerHTML = `
        <h3 class="quiz-question">${q.question}</h3>
        <div class="quiz-options">
          ${q.options
            .map(
              (opt, i) => `
            <button type="button" class="quiz-option" data-opt="${i}">
              <span class="quiz-option-letter">${opt.icon || letters[i] || i + 1}</span>
              <span>${typeof opt === "string" ? opt : opt.label}</span>
            </button>
          `
            )
            .join("")}
        </div>
        <div class="quiz-feedback" id="quiz-feedback"></div>
        <div class="btn-row" id="quiz-next-wrap" style="display:none; justify-content:space-between; margin-top:1.1rem;">
          ${idx > 0 ? `<button type="button" class="btn-ghost" id="quiz-back-btn">← Back</button>` : `<span></span>`}
          <button type="button" class="btn-secondary" id="quiz-next-btn">
            ${idx === questions.length - 1 ? "See My Birthday Picks ✨" : "Next Wish →"}
          </button>
        </div>
      `;

      const optBtns = container.querySelectorAll(".quiz-option");
      const feedbackEl = container.querySelector("#quiz-feedback");
      const nextWrap = container.querySelector("#quiz-next-wrap");
      const nextBtn = container.querySelector("#quiz-next-btn");
      const backBtn = container.querySelector("#quiz-back-btn");

      optBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.opt);
          const opt = q.options[chosen];
          selections[idx] = { question: q.question, opt };

          optBtns.forEach((b) => b.classList.remove("is-correct"));
          btn.classList.add("is-correct");

          if (scoreEl) scoreEl.textContent = `${selections.filter(Boolean).length} chosen`;
          AudioEngine.playSfx("chime");

          const rect = btn.getBoundingClientRect();
          Confetti.burst({
            x: rect.left + rect.width * 0.5,
            y: rect.top + rect.height / 2,
            count: 20,
            theme: "stars",
            spread: 6
          });

          if (feedbackEl && opt && opt.rec) {
            feedbackEl.textContent = `Lovely pick! Adding “${opt.rec.title}” to your birthday dream board. ✨`;
            feedbackEl.classList.add("is-visible");
          }
          if (nextWrap) nextWrap.style.display = "flex";
        });
      });

      if (backBtn) {
        backBtn.addEventListener("click", () => {
          idx -= 1;
          renderQuestion();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (idx < questions.length - 1) {
            idx += 1;
            renderQuestion();
          } else {
            renderResult();
          }
        });
      }
    }

    function renderResult() {
      if (stepEl) stepEl.textContent = "Your Personalized Wishlist ✨";
      if (scoreEl) scoreEl.textContent = "All done!";
      if (barFill) barFill.style.width = "100%";

      AudioEngine.playSfx("open");
      Confetti.celebrateSides();

      const picks = selections.filter(Boolean).slice(0, 3);
      const finalMsg =
        (config.quiz && config.quiz.finalGiftMessage) ||
        "Wishing you a year filled with every cozy adventure and happy smile you picked. Happy Birthday, Sakshi! 🎀";

      container.innerHTML = `
        <div class="quiz-result">
          <h3 class="display-title" style="font-size:2rem; margin-bottom:0.35rem;">Sakshi's Dream Birthday Picks</h3>
          <p class="lead-copy" style="margin:0 auto 1.3rem;">Gift ideas inspired straight from the choices you just made:</p>

          <div class="quiz-recs-grid">
            ${picks
              .map(
                (p, i) => `
              <div class="quiz-rec-card" style="animation-delay:${i * 0.12}s">
                <span class="quiz-rec-icon">${p.opt.icon || "🎁"}</span>
                <strong>${p.opt.rec ? p.opt.rec.title : p.opt.label}</strong>
                <small>${p.opt.rec ? p.opt.rec.note : ""}</small>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="quiz-bonus-gift">
            <button type="button" class="quiz-bonus-btn" id="quiz-final-gift-btn">
              <span class="quiz-mini-gift" aria-hidden="true">🎁</span>
              <span>Tap to Open One Bonus Birthday Gift!</span>
            </button>
            <p class="quiz-bonus-message" id="quiz-bonus-message">${finalMsg}</p>
          </div>

          <div class="btn-row" style="margin-top:1.25rem;">
            <button type="button" class="btn-secondary" id="quiz-retry-btn">↺ Choose Again</button>
          </div>
        </div>
      `;

      const bonusBtn = container.querySelector("#quiz-final-gift-btn");
      const bonusMsg = container.querySelector("#quiz-bonus-message");
      if (bonusBtn && bonusMsg) {
        bonusBtn.addEventListener("click", () => {
          bonusBtn.classList.add("is-opened");
          bonusMsg.classList.add("is-visible");
          AudioEngine.playSfx("open");
          Confetti.grandCelebration();
        });
      }

      const retryBtn = container.querySelector("#quiz-retry-btn");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          idx = 0;
          selections = [];
          renderQuestion();
        });
      }
    }

    renderQuestion();
  }

  /* ------------------------------------------------------------------------
     SCREEN 8: Premium Metallic Gold/Pink Scratch Card + Live Sparkles
     ------------------------------------------------------------------------ */
  let scratchController = null;

  function initScratch(config) {
    const canvas = document.getElementById("scratch-canvas");
    const card = document.getElementById("scratch-card");
    const percentEl = document.getElementById("scratch-percent");
    const revealBtn = document.getElementById("scratch-reveal-btn");
    const resetBtn = document.getElementById("scratch-reset-btn");
    if (!canvas || !card) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let isDrawing = false;
    let isCleared = false;
    let lastPoint = null;
    let moveCounter = 0;

    function paintFoil() {
      const rect = card.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.globalCompositeOperation = "source-over";

      // Rich brushed metallic rose-gold & champagne foil
      const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      grad.addColorStop(0, "#d99ab0");
      grad.addColorStop(0.22, "#f8dfc4");
      grad.addColorStop(0.45, "#e0b376");
      grad.addColorStop(0.68, "#f3c7d8");
      grad.addColorStop(0.86, "#ecd1a8");
      grad.addColorStop(1, "#cc8aa4");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, rect.width, rect.height);

      // Diagonal brushed sheen bands
      ctx.save();
      ctx.globalAlpha = 0.22;
      for (let x = -rect.height; x < rect.width + rect.height; x += 26) {
        ctx.fillStyle = x % 52 === 0 ? "#ffffff" : "#8b5d47";
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 12, 0);
        ctx.lineTo(x + rect.height + 12, rect.height);
        ctx.lineTo(x + rect.height, rect.height);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Metallic glitter speckles
      for (let i = 0; i < 220; i++) {
        ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,0.65)" : "rgba(186,128,62,0.28)";
        ctx.beginPath();
        ctx.arc(Math.random() * rect.width, Math.random() * rect.height, 0.7 + Math.random() * 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Delicate ornate dashed frame
      ctx.strokeStyle = "rgba(255, 250, 244, 0.78)";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([7, 6]);
      ctx.strokeRect(14, 14, rect.width - 28, rect.height - 28);
      ctx.setLineDash([]);

      // Prompt text with subtle highlight
      ctx.fillStyle = "#4d2f3f";
      ctx.font = "700 19px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        (config.scratch && config.scratch.overlayPrompt) || "Scratch gently to reveal ✨",
        rect.width / 2,
        rect.height / 2 - 10
      );
      ctx.font = "500 13px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "rgba(77, 47, 63, 0.8)";
      ctx.fillText("Brush away the rose-gold foil with cursor or finger", rect.width / 2, rect.height / 2 + 18);

      isCleared = false;
      canvas.classList.remove("is-cleared");
      if (percentEl) percentEl.textContent = "Scratched: 0%";
    }

    function getPoint(e) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    function emitScratchSparkle(clientX, clientY) {
      if (prefersReducedMotion || moveCounter % 3 !== 0) return;
      Confetti.burst({
        x: clientX,
        y: clientY,
        count: 3,
        theme: "shimmer",
        spread: 3.2
      });
    }

    function scratchTo(pt) {
      if (isCleared) return;
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 46;

      ctx.beginPath();
      if (lastPoint) {
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
      } else {
        ctx.arc(pt.x, pt.y, 23, 0, Math.PI * 2);
        ctx.fill();
      }
      lastPoint = pt;
    }

    function checkProgress() {
      if (isCleared || canvas.width === 0 || canvas.height === 0) return;
      try {
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let cleared = 0;
        let sampled = 0;
        for (let i = 3; i < data.length; i += 4 * 32) {
          sampled += 1;
          if (data[i] < 128) cleared += 1;
        }
        const pct = Math.min(100, Math.round((cleared / sampled) * 100));
        if (percentEl) percentEl.textContent = `Scratched: ${pct}%`;
        if (pct >= 45) completeReveal();
      } catch (err) {
        // Ignore if tainted
      }
    }

    function completeReveal() {
      if (isCleared) return;
      isCleared = true;
      canvas.classList.add("is-cleared");
      if (percentEl) percentEl.textContent = "Revealed! ✨";
      AudioEngine.playSfx("open");
      const rect = card.getBoundingClientRect();
      Confetti.burst({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        count: 68,
        theme: "celebration",
        spread: 11
      });
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (isCleared) return;
      isDrawing = true;
      canvas.setPointerCapture(e.pointerId);
      const pt = getPoint(e);
      lastPoint = pt;
      scratchTo(pt);
      emitScratchSparkle(e.clientX, e.clientY);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing || isCleared) return;
      scratchTo(getPoint(e));
      moveCounter += 1;
      emitScratchSparkle(e.clientX, e.clientY);
      if (moveCounter % 6 === 0) checkProgress();
    });

    const endDraw = () => {
      if (!isDrawing) return;
      isDrawing = false;
      lastPoint = null;
      checkProgress();
    };
    canvas.addEventListener("pointerup", endDraw);
    canvas.addEventListener("pointercancel", endDraw);

    if (revealBtn) revealBtn.addEventListener("click", completeReveal);
    if (resetBtn) resetBtn.addEventListener("click", paintFoil);

    scratchController = { paintIfFresh: () => { if (!isCleared) paintFoil(); } };
    window.addEventListener("resize", () => {
      if (document.getElementById("screen-8").classList.contains("is-active") && !isCleared) {
        paintFoil();
      }
    });
  }

  /* ------------------------------------------------------------------------
     SCREEN 9: The Birthday Letter (Preserved Intact!)
     ------------------------------------------------------------------------ */
  function initLetter(config) {
    const envWrap = document.getElementById("letter-envelope-wrap");
    const envBtn = document.getElementById("letter-envelope-btn");
    const paper = document.getElementById("letter-paper");
    const textEl = document.getElementById("letter-text");
    const skipBtn = document.getElementById("letter-skip-btn");
    const replayBtn = document.getElementById("letter-replay-btn");
    const foldBtn = document.getElementById("letter-fold-btn");

    if (!envBtn || !paper || !textEl) return;

    const fullText = (config.letter && config.letter.content) || "";
    let typeTimer = null;
    let charIdx = 0;

    function finishTyping() {
      clearTimeout(typeTimer);
      textEl.textContent = fullText;
      if (skipBtn) skipBtn.style.display = "none";
    }

    function startTyping() {
      clearTimeout(typeTimer);
      if (prefersReducedMotion) {
        finishTyping();
        return;
      }

      charIdx = 0;
      textEl.innerHTML = `<span id="typed-output"></span><span class="type-cursor" aria-hidden="true"></span>`;
      const out = textEl.querySelector("#typed-output");
      if (skipBtn) skipBtn.style.display = "inline-flex";

      function tick() {
        if (charIdx >= fullText.length) {
          finishTyping();
          return;
        }
        const ch = fullText[charIdx];
        out.textContent += ch;
        charIdx += 1;
        let delay = 28;
        if (ch === "\n") delay = 190;
        else if (ch === "." || ch === "!" || ch === "?") delay = 240;
        else if (ch === ",") delay = 120;
        typeTimer = setTimeout(tick, delay);
      }
      tick();
    }

    envBtn.addEventListener("click", () => {
      if (envBtn.classList.contains("is-opening")) return;
      envBtn.classList.add("is-opening");
      AudioEngine.playSfx("open");

      const rect = envBtn.getBoundingClientRect();
      Confetti.burst({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height * 0.4,
        count: 30,
        theme: "hearts",
        spread: 6.5
      });

      setTimeout(() => {
        if (envWrap) envWrap.classList.add("is-hidden");
        paper.classList.add("is-open");
        startTyping();
      }, 650);
    });

    if (skipBtn) skipBtn.addEventListener("click", finishTyping);
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        AudioEngine.playSfx("sparkle");
        startTyping();
      });
    }
    if (foldBtn) {
      foldBtn.addEventListener("click", () => {
        clearTimeout(typeTimer);
        paper.classList.remove("is-open");
        envBtn.classList.remove("is-opening");
        if (envWrap) envWrap.classList.remove("is-hidden");
      });
    }
  }

  /* ------------------------------------------------------------------------
     SCREEN 10: GRAND FINALE — Festival Fireworks, Typewriter & Music Sync
     ------------------------------------------------------------------------ */
  const Fireworks = (function () {
    let canvas = null;
    let ctx = null;
    let running = false;
    let rafId = null;
    let autoTimer = null;
    let typeTimer = null;
    let finaleParagraphs = [];

    let stars = [];
    let rockets = [];
    let sparks = [];
    let hearts = [];
    let petals = [];
    let balloons = [];

    const palettes = [
      ["#ffd9a0", "#ff9ec4", "#fff7e8"],
      ["#c9b2ff", "#ffdf8c", "#f9c6d8"],
      ["#7be0ff", "#ffd1a8", "#ffffff"],
      ["#ff92b9", "#ffe596", "#d2b9ff"],
      ["#ffe28a", "#ffa88a", "#fffdf4"]
    ];

    const balloonColors = ["#f4a6c4", "#c5aff4", "#f8d49c", "#9dd9f3", "#ffb7b2"];

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = Array.from({ length: 130 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 0.5 + Math.random() * 1.9,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.03
      }));
    }

    function explode(x, y, shape = null) {
      const pal = palettes[Math.floor(Math.random() * palettes.length)];
      const chosenShape =
        shape || ["peony", "double", "heart", "willow"][Math.floor(Math.random() * 4)];

      if (chosenShape === "heart") {
        const count = 38;
        for (let i = 0; i < count; i++) {
          const t = (Math.PI * 2 * i) / count;
          const vx = 16 * Math.pow(Math.sin(t), 3) * 0.24;
          const vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.24;
          sparks.push({
            x, y, vx, vy,
            color: i % 2 === 0 ? "#ff9ec4" : "#ffe0a8",
            alpha: 1, decay: 0.013, size: 2.6, drag: 0.965, gravity: 0.04, trail: []
          });
        }
        return;
      }

      if (chosenShape === "willow") {
        const count = 48;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
          const speed = 1.6 + Math.random() * 3.8;
          sparks.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: "#ffe2a1",
            alpha: 1, decay: 0.009 + Math.random() * 0.006, size: 2.1, drag: 0.975, gravity: 0.085, trail: []
          });
        }
        return;
      }

      // Peony / Double-ring
      const rings = chosenShape === "double" ? 2 : 1;
      for (let r = 0; r < rings; r++) {
        const count = r === 0 ? 44 : 26;
        const speedBase = r === 0 ? 4.4 : 2.5;
        const col = pal[r % pal.length];
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
          const speed = (speedBase * 0.55) + Math.random() * speedBase;
          sparks.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: Math.random() < 0.78 ? col : pal[2],
            alpha: 1,
            decay: 0.012 + Math.random() * 0.01,
            size: 1.8 + Math.random() * 2,
            drag: 0.972,
            gravity: 0.055,
            trail: []
          });
        }
      }
    }

    function launchAt(targetX, targetY) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const lanes = [0.12, 0.28, 0.5, 0.72, 0.88];
      const startX = targetX !== undefined ? targetX : w * lanes[Math.floor(Math.random() * lanes.length)] + (Math.random() - 0.5) * 50;
      const goalY = targetY !== undefined ? targetY : h * (0.12 + Math.random() * 0.34);
      const pal = palettes[Math.floor(Math.random() * palettes.length)];
      rockets.push({
        x: startX,
        y: h + 16,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(8.2 + Math.random() * 3.8),
        targetY: goalY,
        color: pal[0],
        trail: []
      });
    }

    function grandShow() {
      if (!running) return;
      const positions = [0.16, 0.34, 0.5, 0.66, 0.84];
      positions.forEach((pct, i) => {
        setTimeout(() => {
          launchAt(window.innerWidth * pct, window.innerHeight * (0.15 + (i % 2) * 0.14));
        }, i * 180);
      });
      setTimeout(() => {
        explode(window.innerWidth * 0.5, window.innerHeight * 0.26, "heart");
      }, 920);
      AudioEngine.playSfx("sparkle");
    }

    function spawnAmbientDecor() {
      if (hearts.length < 10 && Math.random() < 0.028) {
        hearts.push({
          x: Math.random() * window.innerWidth,
          y: window.innerHeight + 24,
          vy: 0.45 + Math.random() * 0.65,
          vx: (Math.random() - 0.5) * 0.35,
          size: 7 + Math.random() * 8,
          alpha: 0.28 + Math.random() * 0.32
        });
      }
      if (petals.length < 14 && Math.random() < 0.032) {
        petals.push({
          x: Math.random() * window.innerWidth,
          y: -16,
          vx: (Math.random() - 0.5) * 0.8,
          vy: 0.55 + Math.random() * 0.75,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.03,
          size: 5 + Math.random() * 5,
          alpha: 0.4 + Math.random() * 0.32
        });
      }
      if (balloons.length < 5 && Math.random() < 0.008) {
        balloons.push({
          x: 30 + Math.random() * (window.innerWidth - 60),
          y: window.innerHeight + 60,
          vy: 0.55 + Math.random() * 0.45,
          sway: Math.random() * Math.PI * 2,
          color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
          r: 16 + Math.random() * 7
        });
      }
    }

    function drawMiniHeart(x, y, s) {
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.3);
      ctx.bezierCurveTo(x, y, x - s, y, x - s, y + s * 0.45);
      ctx.bezierCurveTo(x - s, y + s * 0.9, x, y + s * 1.25, x, y + s * 1.5);
      ctx.bezierCurveTo(x, y + s * 1.25, x + s, y + s * 0.9, x + s, y + s * 0.45);
      ctx.bezierCurveTo(x + s, y, x, y, x, y + s * 0.3);
      ctx.fill();
    }

    function loop() {
      if (!running || !ctx) return;
      // Soft trail fade for rich firework streaks
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Twinkling stars
      for (const st of stars) {
        st.phase += st.speed;
        const a = 0.25 + (Math.sin(st.phase) + 1) * 0.36;
        ctx.fillStyle = `rgba(255, 248, 240, ${a})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      spawnAmbientDecor();

      // Floating translucent balloons
      for (let i = balloons.length - 1; i >= 0; i--) {
        const b = balloons[i];
        b.y -= b.vy;
        b.sway += 0.015;
        const bx = b.x + Math.sin(b.sway) * 18;
        if (b.y < -80) {
          balloons.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = 0.45;
        ctx.strokeStyle = "rgba(255,240,245,0.45)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bx, b.y + b.r * 1.15);
        ctx.lineTo(bx + Math.sin(b.sway * 1.5) * 6, b.y + b.r * 3.1);
        ctx.stroke();

        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(bx, b.y, b.r * 0.85, b.r * 1.1, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.beginPath();
        ctx.ellipse(bx - b.r * 0.28, b.y - b.r * 0.35, b.r * 0.18, b.r * 0.35, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Drifting blossom petals
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.x += p.vx + Math.sin(p.rot) * 0.35;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y > window.innerHeight + 24) {
          petals.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = "#f9c4d6";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Rising glowing hearts
      for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i];
        h.y -= h.vy;
        h.x += h.vx;
        if (h.y < -30) {
          hearts.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(244, 158, 188, ${h.alpha})`;
        drawMiniHeart(h.x, h.y, h.size * 0.55);
      }

      // Rockets with comet trails
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          ctx.save();
          ctx.globalAlpha = (t / r.trail.length) * 0.55;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.fillStyle = "#fffaf0";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY) {
          explode(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      // Sparks with delicate trails
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.trail.push({ x: sp.x, y: sp.y });
        if (sp.trail.length > 4) sp.trail.shift();
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += sp.gravity;
        sp.vx *= sp.drag;
        sp.alpha -= sp.decay;
        if (sp.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        if (sp.trail.length > 1) {
          ctx.save();
          ctx.globalAlpha = sp.alpha * 0.4;
          ctx.strokeStyle = sp.color;
          ctx.lineWidth = sp.size * 0.7;
          ctx.beginPath();
          ctx.moveTo(sp.trail[0].x, sp.trail[0].y);
          ctx.lineTo(sp.x, sp.y);
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.globalAlpha = sp.alpha;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(loop);
    }

    function startFinaleTypewriter() {
      const container = document.getElementById("finale-paragraphs");
      if (!container || !finaleParagraphs.length) return;
      clearTimeout(typeTimer);

      const full = finaleParagraphs.join("\n\n");
      if (prefersReducedMotion) {
        container.innerHTML = finaleParagraphs.map((p) => `<p>${p}</p>`).join("");
        return;
      }

      container.innerHTML = `<p class="finale-typed-wrap"><span id="finale-typed"></span><span class="type-cursor finale-cursor" aria-hidden="true"></span></p>`;
      const out = container.querySelector("#finale-typed");
      let pos = 0;

      function step() {
        if (pos >= full.length) {
          const cur = container.querySelector(".finale-cursor");
          if (cur) cur.remove();
          return;
        }
        const ch = full[pos];
        out.textContent += ch;
        pos += 1;
        const delay = ch === "\n" ? 210 : ch === "." ? 200 : 28;
        typeTimer = setTimeout(step, delay);
      }
      step();
    }

    function init(config) {
      canvas = document.getElementById("fireworks-canvas");
      finaleParagraphs = (config && config.finale && config.finale.paragraphs) || [];
      if (!canvas) return;
      ctx = canvas.getContext("2d");
      resize();
      window.addEventListener("resize", resize);

      canvas.addEventListener("click", (e) => {
        if (!running) return;
        explode(e.clientX, e.clientY);
        AudioEngine.playSfx("sparkle");
      });

      // Sync subtle fireworks to music-box beats when on Screen 10!
      AudioEngine.onBeat((step) => {
        if (!running || prefersReducedMotion) return;
        if (step % 4 === 0) launchAt();
      });

      const moreBtn = document.getElementById("more-fireworks-btn");
      if (moreBtn) {
        moreBtn.addEventListener("click", () => {
          grandShow();
          if (!AudioEngine.getState().isPlaying) {
            AudioEngine.play();
          }
        });
      }
    }

    function start() {
      if (running || !canvas) return;
      running = true;
      resize();
      startFinaleTypewriter();

      if (!prefersReducedMotion) {
        setTimeout(() => launchAt(window.innerWidth * 0.25), 250);
        setTimeout(() => launchAt(window.innerWidth * 0.75), 620);
        setTimeout(() => explode(window.innerWidth * 0.5, window.innerHeight * 0.24, "heart"), 1150);
        autoTimer = setInterval(() => {
          if (running) launchAt();
        }, 1650);
      }
      loop();
    }

    function stop() {
      running = false;
      clearInterval(autoTimer);
      clearTimeout(typeTimer);
      cancelAnimationFrame(rafId);
      rockets = [];
      sparks = [];
      hearts = [];
      petals = [];
      balloons = [];
      if (ctx) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }

    return { init, start, stop, grandShow };
  })();

  /* ------------------------------------------------------------------------
     SCREEN 10: Sacred Spiritual Blessings Sanctuary (Deities + Interactive Diyas)
     ------------------------------------------------------------------------ */
  const DEITY_EMBLEMS = {
    ganesh: `
      <svg viewBox="0 0 100 100" width="76" height="76" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="rgba(255,232,188,0.5)" stroke="#d9a157" stroke-width="1.8" stroke-dasharray="4 4"/>
        <circle cx="50" cy="50" r="34" fill="none" stroke="#e4b777" stroke-width="1.2"/>
        <text x="50" y="61" text-anchor="middle" font-size="40" fill="#b45f2a" font-family="Georgia, serif">ॐ</text>
      </svg>`,
    "radha-krishna": `
      <svg viewBox="0 0 100 100" width="76" height="76" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="rgba(220,236,252,0.55)" stroke="#7fa2d8" stroke-width="1.8" stroke-dasharray="4 4"/>
        <path d="M22 68L78 36" stroke="#c89242" stroke-width="5" stroke-linecap="round"/>
        <circle cx="38" cy="59" r="1.8" fill="#5d3b14"/>
        <circle cx="48" cy="53" r="1.8" fill="#5d3b14"/>
        <circle cx="58" cy="47" r="1.8" fill="#5d3b14"/>
        <ellipse cx="64" cy="29" rx="11" ry="16" transform="rotate(28 64 29)" fill="#3b9a8e"/>
        <ellipse cx="64" cy="29" rx="6" ry="9" transform="rotate(28 64 29)" fill="#2b55a8"/>
        <circle cx="64" cy="28" r="3.4" fill="#f7cb6a"/>
      </svg>`,
    shiva: `
      <svg viewBox="0 0 100 100" width="76" height="76" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="rgba(226,220,248,0.55)" stroke="#8b7cc6" stroke-width="1.8" stroke-dasharray="4 4"/>
        <path d="M50 18V82" stroke="#6c5aa4" stroke-width="4" stroke-linecap="round"/>
        <path d="M35 28C34 45 42 48 50 48C58 48 66 45 65 28" fill="none" stroke="#6c5aa4" stroke-width="4" stroke-linecap="round"/>
        <path d="M62 24A14 14 0 1 1 62 42A10 10 0 1 0 62 24Z" fill="#e6b86a" opacity="0.9"/>
        <path d="M26 70L50 56L74 70" fill="none" stroke="#9987ce" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>
      </svg>`,
    "lakshmi-saraswati": `
      <svg viewBox="0 0 100 100" width="76" height="76" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="rgba(255,224,234,0.6)" stroke="#d987a6" stroke-width="1.8" stroke-dasharray="4 4"/>
        <path d="M50 26C56 38 56 50 50 62C44 50 44 38 50 26Z" fill="#e984a8"/>
        <path d="M30 40C42 42 48 50 50 62C38 58 32 50 30 40Z" fill="#f3a8c4"/>
        <path d="M70 40C58 42 52 50 50 62C62 58 68 50 70 40Z" fill="#f3a8c4"/>
        <path d="M22 54C36 52 44 56 50 64C36 66 26 62 22 54Z" fill="#f8c8d9"/>
        <path d="M78 54C64 52 56 56 50 64C64 66 74 62 78 54Z" fill="#f8c8d9"/>
        <ellipse cx="50" cy="70" rx="22" ry="4.5" fill="#e4b36c" opacity="0.72"/>
      </svg>`
  };

  function initBlessings(config) {
    const grid = document.getElementById("deities-grid");
    const panel = document.getElementById("blessing-detail-panel");
    const diyaTray = document.getElementById("diya-tray");
    const diyaStatus = document.getElementById("diya-status-pill");
    const cfg = config.blessings;
    if (!grid || !cfg) return;

    const deities = cfg.deities || [];
    grid.innerHTML = "";
    deities.forEach((d) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "deity-card tilt-3d";
      card.dataset.deity = d.id;
      card.innerHTML = `
        <div class="deity-halo" aria-hidden="true"></div>
        <div class="deity-emblem">${DEITY_EMBLEMS[d.id] || DEITY_EMBLEMS.ganesh}</div>
        <h3 class="deity-name">${d.name}</h3>
        <span class="deity-role">${d.role}</span>
        <span class="deity-mantra">${d.mantra}</span>
      `;
      card.addEventListener("click", () => {
        grid.querySelectorAll(".deity-card").forEach((c) => c.classList.remove("is-blessed"));
        card.classList.add("is-blessed");
        AudioEngine.playSfx("bell");

        const rect = card.getBoundingClientRect();
        Confetti.burst({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height * 0.35,
          count: 26,
          theme: "shimmer",
          spread: 6.5
        });

        if (panel) {
          panel.innerHTML = `
            <span class="blessing-mantra-lg">${d.mantra}</span>
            <h4 class="blessing-title">${d.name} — Blessing for Sakshi</h4>
            <p class="blessing-body">${d.blessing}</p>
          `;
          panel.classList.remove("is-visible");
          void panel.offsetWidth;
          panel.classList.add("is-visible");
        }
      });
      grid.appendChild(card);
    });

    // Interactive Brass/Earthen Diya Tray
    if (diyaTray) {
      const total = cfg.diyaCount || 5;
      let lit = 0;
      diyaTray.innerHTML = "";
      const updateDiyaStatus = () => {
        if (diyaStatus) {
          diyaStatus.textContent =
            lit === total
              ? "All 5 diyas are glowing — may divine light always guide Sakshi 🙏✨"
              : `Tap each diya to light a prayer: ${lit} / ${total}`;
        }
      };

      for (let i = 0; i < total; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "diya-btn";
        btn.setAttribute("aria-label", `Light diya ${i + 1}`);
        btn.innerHTML = `
          <span class="diya-flame-wrap" aria-hidden="true">
            <span class="diya-glow"></span>
            <span class="diya-flame"></span>
          </span>
          <span class="diya-bowl" aria-hidden="true"></span>
        `;
        btn.addEventListener("click", () => {
          if (btn.classList.contains("is-lit")) return;
          btn.classList.add("is-lit");
          lit += 1;
          AudioEngine.playSfx("bell");
          const r = btn.getBoundingClientRect();
          Confetti.burst({
            x: r.left + r.width / 2,
            y: r.top + 8,
            count: 14,
            theme: "shimmer",
            spread: 4.5
          });
          updateDiyaStatus();
          if (lit === total) {
            setTimeout(() => {
              Confetti.celebrateSides();
              showToast("Every diya glows brightly with blessings for Sakshi 🪔✨");
            }, 260);
          }
        });
        diyaTray.appendChild(btn);
      }
      updateDiyaStatus();
    }
  }

  window.BirthdayInteractions = {
    initCake,
    initJar,
    initGifts,
    initQuiz,
    initScratch,
    initLetter,
    initBlessings,
    Fireworks,
    onEnterScreen(screenNum) {
      if (screenNum === 8 && scratchController) {
        requestAnimationFrame(() => scratchController.paintIfFresh());
      }
      if (screenNum === 11) {
        Fireworks.start();
      } else {
        Fireworks.stop();
      }
    }
  };
})();
