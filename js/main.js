/* ==========================================================================
   MAIN.JS — Application Bootstrap, 10-Screen Journey, Music HUD & Navigation
   ========================================================================== */

(function () {
  const config = window.BIRTHDAY_CONFIG;
  const {
    getDateGreeting,
    initAmbient,
    initCustomCursor,
    initParallax3D,
    Confetti,
    AudioEngine,
    showToast
  } = window.BirthdayUtils;

  const totalScreens = 11;
  let currentScreen = 1;
  let visited = new Set([1]);
  let isTransitioning = false;

  /* ------------------------------------------------------------------------
     Populate Editable Text From config.js
     ------------------------------------------------------------------------ */
  function hydrateCopy() {
    const greeting = getDateGreeting(config);

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el && typeof text === "string") el.textContent = text;
    };

    // Date & Brand
    setText("hud-brand-name", `For ${config.recipientName}`);
    setText("hud-date-label", greeting.short);
    setText("invite-date-text", greeting.pill);

    // Screen 1
    setText("invite-whisper", config.invitation.whisper);
    setText("invite-heading", config.invitation.heading);
    setText("invite-cta-text", config.invitation.cta);

    // Screen 2
    setText("welcome-eyebrow", config.welcome.eyebrow);
    setText("welcome-message", config.welcome.message);
    setText("welcome-cta-text", config.welcome.cta);
    setText("welcome-music-title", config.music.title);
    setText("welcome-music-sub", config.music.subtitle);

    // Screen 3
    setText("celebration-eyebrow", config.celebration.eyebrow);
    setText("celebration-heading", config.celebration.heading);
    setText("celebration-message", config.celebration.message);
    setText("wish-banner", config.celebration.wishBanner);
    setText("celebration-hero-text", config.celebration.celebrationHeadline || "Happy Birthday, Sakshi!");

    // Screen 4
    setText("gallery-eyebrow", config.gallery.eyebrow);
    setText("gallery-heading", config.gallery.heading);
    setText("gallery-subtitle", config.gallery.subtitle);

    // Screen 5
    setText("jar-eyebrow", config.jar.eyebrow);
    setText("jar-heading", config.jar.heading);
    setText("jar-subtitle", config.jar.subtitle);

    // Screen 7
    setText("quiz-eyebrow", config.quiz.eyebrow);
    setText("quiz-heading", config.quiz.heading);
    setText("quiz-subtitle", config.quiz.subtitle);

    // Screen 8
    setText("scratch-eyebrow", config.scratch.eyebrow);
    setText("scratch-heading", config.scratch.heading);
    setText("scratch-subtitle", config.scratch.subtitle);
    setText("scratch-secret-text", config.scratch.hiddenMessage);

    // Screen 9
    setText("letter-eyebrow", config.letter.eyebrow);
    setText("letter-heading", config.letter.heading);
    setText("letter-seal-char", config.letter.sealInitial || "S");

    // Screen 10: Sacred Blessings Sanctuary
    if (config.blessings) {
      setText("blessings-eyebrow", config.blessings.eyebrow);
      setText("blessings-heading", config.blessings.heading);
      setText("blessings-subtitle", config.blessings.subtitle);
    }

    // Screen 11: Night Sky Grand Finale
    setText("finale-whisper", config.finale.whisper);
    setText("finale-heading", config.finale.heading);
    const finParas = document.getElementById("finale-paragraphs");
    if (finParas && Array.isArray(config.finale.paragraphs)) {
      finParas.innerHTML = config.finale.paragraphs.map((p) => `<p>${p}</p>`).join("");
    }
  }

  /* ------------------------------------------------------------------------
     Build Chapter Map Drawer & Bottom Dots
     ------------------------------------------------------------------------ */
  function buildNavigationUI() {
    const dotsWrap = document.getElementById("nav-dots");
    const chapterGrid = document.getElementById("chapter-grid");

    if (dotsWrap) {
      dotsWrap.innerHTML = "";
      for (let i = 1; i <= totalScreens; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "nav-dot";
        dot.dataset.screen = String(i);
        dot.setAttribute("aria-label", `Go to screen ${i}`);
        dot.addEventListener("click", () => goToScreen(i));
        dotsWrap.appendChild(dot);
      }
    }

    if (chapterGrid) {
      chapterGrid.innerHTML = "";
      config.chapters.forEach((ch) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chapter-item";
        btn.dataset.screen = String(ch.num);
        btn.innerHTML = `
          <span class="chapter-item-num">${String(ch.num).padStart(2, "0")}</span>
          <span class="chapter-item-title">${ch.title}</span>
          <span class="chapter-item-status" aria-hidden="true"></span>
        `;
        btn.addEventListener("click", () => {
          toggleChapterDrawer(false);
          goToScreen(ch.num);
        });
        chapterGrid.appendChild(btn);
      });
    }
  }

  function updateHUD() {
    const topHud = document.getElementById("top-hud");
    const bottomNav = document.getElementById("bottom-nav");
    const stepCount = document.getElementById("hud-step-count");
    const stepName = document.getElementById("hud-step-name");
    const progressFill = document.getElementById("hud-progress-fill");
    const prevBtn = document.getElementById("nav-prev-btn");
    const nextBtn = document.getElementById("nav-next-btn");

    const showChrome = currentScreen > 1;
    if (topHud) topHud.classList.toggle("is-visible", showChrome);
    if (bottomNav) bottomNav.classList.toggle("is-visible", showChrome);
    document.body.classList.toggle("night-mode", currentScreen === 11);
    document.body.classList.toggle("blessings-mode", currentScreen === 10);

    const chapter = config.chapters[currentScreen - 1];
    if (stepCount) stepCount.textContent = `${String(currentScreen).padStart(2, "0")} / ${totalScreens}`;
    if (stepName && chapter) stepName.textContent = chapter.title;
    if (progressFill) progressFill.style.width = `${(currentScreen / totalScreens) * 100}%`;

    if (prevBtn) prevBtn.disabled = currentScreen <= 1;
    if (nextBtn) nextBtn.disabled = currentScreen >= totalScreens;

    document.querySelectorAll(".nav-dot").forEach((dot) => {
      dot.classList.toggle("is-active", Number(dot.dataset.screen) === currentScreen);
    });

    document.querySelectorAll(".chapter-item").forEach((item) => {
      const n = Number(item.dataset.screen);
      item.classList.toggle("is-active", n === currentScreen);
      const status = item.querySelector(".chapter-item-status");
      if (status) {
        status.textContent = n === currentScreen ? "Here" : visited.has(n) ? "✓" : "";
      }
    });
  }

  /* ------------------------------------------------------------------------
     Screen Transition State Machine
     ------------------------------------------------------------------------ */
  function goToScreen(targetNum) {
    if (targetNum < 1 || targetNum > totalScreens || targetNum === currentScreen || isTransitioning) {
      return;
    }

    const fromEl = document.getElementById(`screen-${currentScreen}`);
    const toEl = document.getElementById(`screen-${targetNum}`);
    if (!fromEl || !toEl) return;

    isTransitioning = true;
    fromEl.classList.remove("is-active");
    fromEl.classList.add("is-leaving");

    setTimeout(() => {
      fromEl.classList.remove("is-leaving");
      currentScreen = targetNum;
      visited.add(targetNum);

      window.scrollTo({ top: 0, behavior: "instant" });
      toEl.classList.add("is-active");
      updateHUD();
      window.BirthdayInteractions.onEnterScreen(targetNum);

      isTransitioning = false;
    }, 320);
  }

  /* ------------------------------------------------------------------------
     Chapter Drawer & Volume Popover
     ------------------------------------------------------------------------ */
  function toggleChapterDrawer(open) {
    const drawer = document.getElementById("chapter-drawer");
    const backdrop = document.getElementById("chapter-backdrop");
    if (!drawer || !backdrop) return;
    drawer.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
  }

  function setupAudioBindings() {
    AudioEngine.init(config.music);

    const hudAudioBtn = document.getElementById("hud-audio-toggle");
    const hudAudioLabel = document.getElementById("hud-audio-label");
    const welcomeAudioBtn = document.getElementById("welcome-music-btn");
    const welcomeMusicDisc = document.getElementById("welcome-music-disc");
    const volBtn = document.getElementById("hud-volume-btn");
    const volPopover = document.getElementById("volume-popover");
    const volSliderHud = document.getElementById("hud-volume-slider");
    const volSliderWelcome = document.getElementById("welcome-volume-slider");
    const volPct = document.getElementById("volume-percent-label");
    const sourceNote = document.getElementById("volume-source-note");
    const sfxBtn = document.getElementById("hud-sfx-btn");

    const initPct = Math.round((config.music.defaultVolume || 0.45) * 100);
    if (volSliderHud) volSliderHud.value = String(initPct);
    if (volSliderWelcome) volSliderWelcome.value = String(initPct);
    if (volPct) volPct.textContent = `${initPct}%`;

    const handleVolumeInput = (val) => {
      AudioEngine.setVolume(val / 100);
      if (volSliderHud) volSliderHud.value = String(val);
      if (volSliderWelcome) volSliderWelcome.value = String(val);
      if (volPct) volPct.textContent = `${val}%`;
    };

    if (hudAudioBtn) hudAudioBtn.addEventListener("click", () => AudioEngine.toggle());
    if (welcomeAudioBtn) welcomeAudioBtn.addEventListener("click", () => AudioEngine.toggle());
    if (volSliderHud) volSliderHud.addEventListener("input", (e) => handleVolumeInput(e.target.value));
    if (volSliderWelcome) volSliderWelcome.addEventListener("input", (e) => handleVolumeInput(e.target.value));

    if (sfxBtn) {
      sfxBtn.addEventListener("click", () => {
        const muted = AudioEngine.toggleSfx();
        sfxBtn.classList.toggle("is-muted", muted);
        sfxBtn.title = muted ? "Sound effects muted" : "Mute sound effects";
        showToast(muted ? "Sound effects muted" : "Sound effects enabled ✨");
      });
    }

    if (volBtn && volPopover) {
      volBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        volPopover.classList.toggle("is-open");
      });
      document.addEventListener("click", (e) => {
        if (!volPopover.contains(e.target) && e.target !== volBtn) {
          volPopover.classList.remove("is-open");
        }
      });
    }

    AudioEngine.subscribe(({ isPlaying, usingSynth }) => {
      if (hudAudioBtn) hudAudioBtn.classList.toggle("is-playing", isPlaying);
      if (hudAudioLabel) hudAudioLabel.textContent = isPlaying ? "Pause" : "Music";
      if (welcomeMusicDisc) welcomeMusicDisc.classList.toggle("is-spinning", isPlaying);
      if (welcomeAudioBtn) {
        welcomeAudioBtn.innerHTML = isPlaying
          ? `<span>Pause</span>`
          : `<span>Play Music</span>`;
      }
      if (sourceNote) {
        sourceNote.textContent = usingSynth
          ? "Playing built-in gentle music box. Drop an MP3 in assets/music/birthday-theme.mp3 anytime."
          : `Track: ${config.music.title}`;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Wire Buttons, Envelope Unlock, Keyboard & Loading Screen
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Screen 1 Unlock Surprise
    const envWrap = document.getElementById("invite-envelope-wrap");
    const unlockBtn = document.getElementById("unlock-btn");

    const openInvitation = () => {
      if (envWrap && envWrap.classList.contains("is-opening")) return;
      if (envWrap) envWrap.classList.add("is-opening");
      AudioEngine.playSfx("open");

      const rect = envWrap ? envWrap.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
      Confetti.burst({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height * 0.4,
        count: 42,
        theme: "hearts",
        spread: 8
      });

      setTimeout(() => {
        goToScreen(2);
        setTimeout(() => {
          if (envWrap) envWrap.classList.remove("is-opening");
        }, 500);
      }, 880);
    };

    if (envWrap) {
      envWrap.addEventListener("click", openInvitation);
      envWrap.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openInvitation();
        }
      });
    }
    if (unlockBtn) unlockBtn.addEventListener("click", openInvitation);

    // Generic [data-goto] buttons across all screens
    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.goto);
        AudioEngine.playSfx("sparkle");
        goToScreen(target);
      });
    });

    // Bottom Navigation Arrows
    const prevBtn = document.getElementById("nav-prev-btn");
    const nextBtn = document.getElementById("nav-next-btn");
    if (prevBtn) prevBtn.addEventListener("click", () => goToScreen(currentScreen - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goToScreen(currentScreen + 1));

    // Chapter Drawer
    const progressBtn = document.getElementById("hud-progress-btn");
    const closeBtn = document.getElementById("chapter-close-btn");
    const backdrop = document.getElementById("chapter-backdrop");
    if (progressBtn) progressBtn.addEventListener("click", () => toggleChapterDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => toggleChapterDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => toggleChapterDrawer(false));

    // Replay entire experience
    const replayAllBtn = document.getElementById("replay-experience-btn");
    if (replayAllBtn) {
      replayAllBtn.addEventListener("click", () => {
        AudioEngine.playSfx("open");
        goToScreen(1);
        showToast("Back to the beginning ✨");
      });
    }

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (window.BirthdayGallery.isLightboxOpen()) return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight" && currentScreen < totalScreens && currentScreen > 1) {
        goToScreen(currentScreen + 1);
      } else if (e.key === "ArrowLeft" && currentScreen > 1) {
        goToScreen(currentScreen - 1);
      } else if (e.key === "Escape") {
        toggleChapterDrawer(false);
      }
    });
  }

  function hideLoaderOnce() {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("is-hidden");
  }

  function initPrivacyGate() {
    const gate = document.getElementById("privacy-gate");
    const form = document.getElementById("privacy-gate-form");
    const input = document.getElementById("privacy-code-input");
    const errorEl = document.getElementById("privacy-error");
    const privacy = config.privacy;

    if (!gate || !privacy || !privacy.gateEnabled) {
      if (gate) gate.classList.add("is-unlocked");
      return;
    }

    const storageKey = "sakshi_birthday_unlocked_v1";
    const params = new URLSearchParams(window.location.search);
    const urlToken = (params.get("access") || "").trim();
    const expectedToken = (privacy.qrToken || "").trim();
    const expectedCode = (privacy.secretCode || "").trim().toUpperCase();

    const unlock = (celebrate = false) => {
      try {
        sessionStorage.setItem(storageKey, "1");
      } catch (err) {
        // ignore storage restrictions
      }
      gate.classList.add("is-unlocked");
      document.body.classList.remove("is-locked");
      if (celebrate) {
        AudioEngine.playSfx("open");
        Confetti.celebrateSides();
      }
    };

    // 1. Auto-unlock if scanned via the private QR link token
    if (urlToken && expectedToken && urlToken === expectedToken) {
      try {
        const cleanUrl = window.location.pathname + window.location.hash;
        window.history.replaceState({}, document.title, cleanUrl);
      } catch (err) {
        // ignore file:// restrictions
      }
      unlock(false);
      return;
    }

    // 2. Keep unlocked for the current browser tab session
    try {
      if (sessionStorage.getItem(storageKey) === "1") {
        unlock(false);
        return;
      }
    } catch (err) {
      // ignore
    }

    // Lock experience until code/QR scan succeeds
    document.body.classList.add("is-locked");

    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const entered = input.value.trim().toUpperCase();
        if (entered && (entered === expectedCode || entered === expectedToken.toUpperCase())) {
          if (errorEl) errorEl.textContent = "";
          unlock(true);
        } else {
          if (errorEl) {
            errorEl.textContent = "That code doesn't match — please scan your birthday card or try again.";
          }
          form.classList.remove("is-shake");
          void form.offsetWidth;
          form.classList.add("is-shake");
          AudioEngine.playSfx("soft");
        }
      });
    }
  }

  function init() {
    initPrivacyGate();
    hydrateCopy();
    buildNavigationUI();
    setupAudioBindings();
    initAmbient();
    initCustomCursor();
    initParallax3D();

    window.BirthdayGallery.init(config);
    window.BirthdayInteractions.initCake(config);
    window.BirthdayInteractions.initJar(config);
    window.BirthdayInteractions.initGifts(config);
    window.BirthdayInteractions.initQuiz(config);
    window.BirthdayInteractions.initScratch(config);
    window.BirthdayInteractions.initLetter(config);
    window.BirthdayInteractions.initBlessings(config);
    window.BirthdayInteractions.Fireworks.init(config);

    bindEvents();
    updateHUD();

    // Hide magical loader gracefully
    setTimeout(hideLoaderOnce, 900);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
