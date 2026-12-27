/* ==========================================================================
   GALLERY.JS — Unlimited Hanging String Marquee, Scrapbook, Timeline & Lightbox
   ========================================================================== */

(function () {
  window.BirthdayGallery = (function () {
    let photos = [];
    let currentIndex = 0;
    let lightboxEl = null;
    let lightboxMedia = null;
    let lightboxTag = null;
    let lightboxCaption = null;
    let lightboxCounter = null;
    let touchStartX = 0;

    function createFallbackMarkup(photo) {
      return `
        <div class="polaroid-fallback">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="3"></rect>
            <circle cx="9" cy="10" r="1.5"></circle>
            <path d="M21 15l-5-5L5 19"></path>
          </svg>
          <strong>${photo.label || "Photo Placeholder"}</strong>
          <small>${photo.src}</small>
        </div>
      `;
    }

    function createPolaroidCard(photo, idx, isHanging = false) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = isHanging ? "polaroid-card polaroid-card--hanging" : "polaroid-card";
      const tilt = photo.rotation !== undefined ? photo.rotation : ((idx % 2 === 0 ? -1 : 1) * (1.8 + (idx % 3) * 0.8));
      card.style.setProperty("--tilt", `${tilt}deg`);
      card.setAttribute("aria-label", `Open ${photo.label || `photo ${idx + 1}`}`);

      const fastener = isHanging
        ? `<span class="polaroid-clip" aria-hidden="true"><span class="clip-pin"></span></span>`
        : `<span class="polaroid-tape" aria-hidden="true"></span>`;

      card.innerHTML = `
        ${fastener}
        <div class="polaroid-frame">
          <img src="${photo.src}" alt="${photo.label || `Memory ${idx + 1}`}" loading="lazy" />
        </div>
        <div class="polaroid-meta">
          <div class="polaroid-tag">${photo.dateLabel || photo.label || `Memory ${idx + 1}`}</div>
          <p class="polaroid-caption">${photo.caption || ""}</p>
        </div>
      `;

      const img = card.querySelector("img");
      img.addEventListener("error", () => {
        const frame = card.querySelector(".polaroid-frame");
        if (frame) frame.innerHTML = createFallbackMarkup(photo);
      });

      card.addEventListener("click", () => {
        window.BirthdayUtils.AudioEngine.playSfx("sparkle");
        openLightbox(idx);
      });

      return card;
    }

    function buildHangingRow(rowItems, direction, rowIndex) {
      const row = document.createElement("div");
      row.className = `hanging-row hanging-row--${direction}`;

      // Decorative draped silk ribbon cloth, wire & tiny warm fairy lights
      const cloth = document.createElement("div");
      cloth.className = "hanging-cloth-drape";
      cloth.setAttribute("aria-hidden", "true");
      row.appendChild(cloth);

      const wire = document.createElement("div");
      wire.className = "hanging-wire";
      wire.setAttribute("aria-hidden", "true");
      const bulbCount = 14;
      for (let b = 0; b < bulbCount; b++) {
        const bulb = document.createElement("span");
        bulb.className = "fairy-bulb";
        bulb.style.left = `${(b + 0.5) * (100 / bulbCount)}%`;
        bulb.style.animationDelay = `${(b * 0.27 + rowIndex * 0.4).toFixed(2)}s`;
        wire.appendChild(bulb);
      }
      row.appendChild(wire);

      const viewport = document.createElement("div");
      viewport.className = "hanging-viewport";

      const track = document.createElement("div");
      track.className = "hanging-track";

      // Repeat enough items so marquee stays completely seamless for 1, 3, 6, or 50+ photos
      const minPerHalf = Math.max(rowItems.length, 6);
      const halfItems = [];
      while (halfItems.length < minPerHalf) {
        for (const item of rowItems) {
          halfItems.push(item);
        }
      }

      // Duration scales smoothly with total cards so visual speed stays dreamy & readable
      const durationSec = Math.max(24, halfItems.length * 6.5);
      track.style.setProperty("--marquee-duration", `${durationSec}s`);

      // Build two identical halves for seamless 0 -> -50% infinite loop
      for (let copy = 0; copy < 2; copy++) {
        const group = document.createElement("div");
        group.className = "hanging-group";
        if (copy === 1) group.setAttribute("aria-hidden", "true");

        halfItems.forEach((item) => {
          const card = createPolaroidCard(item.photo, item.originalIndex, true);
          if (copy === 1) card.tabIndex = -1;
          group.appendChild(card);
        });
        track.appendChild(group);
      }

      // Touch-friendly pause while holding/interacting on mobile
      let resumeTimer = null;
      const pauseRow = () => {
        clearTimeout(resumeTimer);
        row.classList.add("is-paused");
      };
      const resumeRow = (delay = 0) => {
        clearTimeout(resumeTimer);
        resumeTimer = setTimeout(() => row.classList.remove("is-paused"), delay);
      };

      row.addEventListener("mouseenter", pauseRow);
      row.addEventListener("mouseleave", () => resumeRow(0));
      row.addEventListener("touchstart", pauseRow, { passive: true });
      row.addEventListener("touchend", () => resumeRow(1600), { passive: true });
      row.addEventListener("touchcancel", () => resumeRow(800), { passive: true });
      row.addEventListener("focusin", pauseRow);
      row.addEventListener("focusout", () => resumeRow(200));

      viewport.appendChild(track);
      row.appendChild(viewport);
      return row;
    }

    function renderHangingStrings(containerEl) {
      containerEl.innerHTML = "";
      if (!photos.length) return;

      // Split unlimited photos cleanly across 2 alternating rows
      const indexed = photos.map((photo, originalIndex) => ({ photo, originalIndex }));
      const rowA = [];
      const rowB = [];
      indexed.forEach((item, i) => {
        if (i % 2 === 0) rowA.push(item);
        else rowB.push(item);
      });

      containerEl.appendChild(buildHangingRow(rowA.length ? rowA : indexed, "ltr", 0));
      containerEl.appendChild(buildHangingRow(rowB.length ? rowB : indexed, "rtl", 1));
    }

    function renderGrid(gridEl) {
      gridEl.innerHTML = "";
      photos.forEach((photo, idx) => {
        gridEl.appendChild(createPolaroidCard(photo, idx, false));
      });
    }

    function updateLightbox() {
      const photo = photos[currentIndex];
      if (!photo || !lightboxMedia) return;

      lightboxMedia.innerHTML = "";
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.label || `Photo ${currentIndex + 1}`;
      img.addEventListener("error", () => {
        lightboxMedia.innerHTML = createFallbackMarkup(photo);
      });
      lightboxMedia.appendChild(img);

      lightboxTag.textContent = photo.dateLabel || photo.label || `Memory ${currentIndex + 1}`;
      lightboxCaption.textContent = photo.caption || "";
      lightboxCounter.textContent = `${currentIndex + 1} / ${photos.length}`;
    }

    function openLightbox(index) {
      currentIndex = index;
      updateLightbox();
      lightboxEl.classList.add("is-open");
      lightboxEl.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      if (!lightboxEl) return;
      lightboxEl.classList.remove("is-open");
      lightboxEl.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function stepLightbox(dir) {
      currentIndex = (currentIndex + dir + photos.length) % photos.length;
      updateLightbox();
    }

    function isLightboxOpen() {
      return Boolean(lightboxEl && lightboxEl.classList.contains("is-open"));
    }

    function setGalleryView(mode, hangingEl, gridEl, tabs) {
      Object.entries(tabs).forEach(([key, btn]) => {
        if (!btn) return;
        const active = key === mode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      if (hangingEl) hangingEl.classList.toggle("is-hidden", mode !== "hanging");
      if (gridEl) {
        gridEl.classList.toggle("is-hidden", mode === "hanging");
        gridEl.classList.toggle("is-timeline", mode === "timeline");
      }
    }

    function init(config) {
      // Make a copy so live uploads never mutate original config array unexpectedly
      photos = ((config.gallery && config.gallery.photos) || []).slice();
      const hangingEl = document.getElementById("gallery-hanging");
      const gridEl = document.getElementById("gallery-grid");
      const countBadge = document.getElementById("gallery-count-pill");
      const uploadInput = document.getElementById("gallery-upload-input");
      if (!gridEl) return;

      function refreshGallery() {
        if (countBadge) {
          countBadge.textContent = `${photos.length} ${photos.length === 1 ? "photo" : "photos"} • Unlimited 3D Gallery`;
        }
        if (hangingEl) renderHangingStrings(hangingEl);
        renderGrid(gridEl);
      }

      refreshGallery();

      // Unlimited live photo uploads (client-side preview)
      if (uploadInput) {
        uploadInput.addEventListener("change", (e) => {
          const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/"));
          if (!files.length) return;
          files.forEach((file) => {
            const url = URL.createObjectURL(file);
            const num = photos.length + 1;
            const cleanName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
            photos.push({
              src: url,
              label: `Added Photo ${num}`,
              dateLabel: `Memory ${String(num).padStart(2, "0")}`,
              caption: cleanName || "A newly added memory ✨",
              rotation: Number(((Math.random() - 0.5) * 6.5).toFixed(1))
            });
          });
          refreshGallery();
          window.BirthdayUtils.AudioEngine.playSfx("open");
          window.BirthdayUtils.Confetti.burst({
            x: window.innerWidth / 2,
            y: window.innerHeight * 0.35,
            count: 28,
            theme: "shimmer",
            spread: 7
          });
          window.BirthdayUtils.showToast(
            `Added ${files.length} ${files.length === 1 ? "photo" : "photos"} to the 3D gallery! ✨`
          );
          uploadInput.value = "";
        });
      }

      // View switchers (Hanging Strings / Scrapbook Grid / Timeline View)
      const tabs = {
        hanging: document.getElementById("tab-hanging"),
        scrapbook: document.getElementById("tab-scrapbook"),
        timeline: document.getElementById("tab-timeline")
      };

      Object.entries(tabs).forEach(([mode, btn]) => {
        if (!btn) return;
        btn.addEventListener("click", () => {
          window.BirthdayUtils.AudioEngine.playSfx("sparkle");
          setGalleryView(mode, hangingEl, gridEl, tabs);
        });
      });

      setGalleryView(hangingEl ? "hanging" : "scrapbook", hangingEl, gridEl, tabs);

      // Lightbox references
      lightboxEl = document.getElementById("lightbox");
      lightboxMedia = document.getElementById("lightbox-media");
      lightboxTag = document.getElementById("lightbox-tag");
      lightboxCaption = document.getElementById("lightbox-caption");
      lightboxCounter = document.getElementById("lightbox-counter");

      const closeBtn = document.getElementById("lightbox-close");
      const prevBtn = document.getElementById("lightbox-prev");
      const nextBtn = document.getElementById("lightbox-next");

      if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
      if (prevBtn) prevBtn.addEventListener("click", () => stepLightbox(-1));
      if (nextBtn) nextBtn.addEventListener("click", () => stepLightbox(1));

      if (lightboxEl) {
        lightboxEl.addEventListener("click", (e) => {
          if (e.target === lightboxEl) closeLightbox();
        });

        lightboxEl.addEventListener("touchstart", (e) => {
          touchStartX = e.touches[0].clientX;
        }, { passive: true });

        lightboxEl.addEventListener("touchend", (e) => {
          const delta = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(delta) > 48) {
            stepLightbox(delta < 0 ? 1 : -1);
          }
        }, { passive: true });
      }

      document.addEventListener("keydown", (e) => {
        if (!isLightboxOpen()) return;
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
      });
    }

    return { init, isLightboxOpen, closeLightbox };
  })();
})();
