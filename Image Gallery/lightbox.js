(function () {
  "use strict";

  /* DOM refs */
  const lightbox   = document.getElementById("lightbox");
  if (!lightbox) return; 

  const backdrop   = lightbox.querySelector(".lightbox__backdrop");
  const panel      = lightbox.querySelector(".lightbox__panel");
  const closeBtn   = lightbox.querySelector(".lb-close");
  const prevBtn    = lightbox.querySelector("#lbPrev");
  const nextBtn    = lightbox.querySelector("#lbNext");
  const counter    = lightbox.querySelector("#lbCounter");
  const lbImg      = lightbox.querySelector("#lbImg");
  const lbCategory = lightbox.querySelector("#lbCategory");
  const lbTitle    = lightbox.querySelector("#lbTitle");
  const lbDesc     = lightbox.querySelector("#lbDesc");
  const lbPhotog   = lightbox.querySelector("#lbPhotog");
  const lbLocation = lightbox.querySelector("#lbLocation");
  const lbCamera   = lightbox.querySelector("#lbCamera");
  const lbYear     = lightbox.querySelector("#lbYear");

  /*  Internal state */
  let visibleIndices = []; 
  let cursor = 0;          
  let lastFocused = null; 

  /*  Populate lightbox with a photo  */
  function populate(photo) {
    lbImg.classList.add("is-loading");

    const hqSrc = photo.src.replace("w=800", "w=1400");

    const tmp = new Image();
    tmp.onload = () => {
      lbImg.src = hqSrc;
      lbImg.alt = `${photo.title} — ${photo.location}`;
      lbImg.classList.remove("is-loading");
    };
    tmp.onerror = () => {
      /* Fallback: show original src if HQ fails */
      lbImg.src = photo.src;
      lbImg.classList.remove("is-loading");
    };
    tmp.src = hqSrc;

    /* Text fields update instantly — no flicker */
    lbCategory.textContent = photo.category;
    lbTitle.textContent    = photo.title;
    lbDesc.textContent     = photo.description;
    lbPhotog.textContent   = photo.photographer;
    lbLocation.textContent = photo.location;
    lbCamera.textContent   = photo.camera;
    lbYear.textContent     = photo.year;

    counter.textContent = `${cursor + 1} / ${visibleIndices.length}`;

    /* Disable edge buttons */
    prevBtn.disabled = cursor === 0;
    nextBtn.disabled = cursor === visibleIndices.length - 1;
  }

  /* Called from gallery.js — exposed on window at bottom of file */
  function openLightbox(indices, position) {
    visibleIndices = indices;
    cursor         = position;
    lastFocused    = document.activeElement;

    populate(PHOTOS[visibleIndices[cursor]]);

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; /* prevent background scroll */

    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    /* Return focus to the card that opened the lightbox */
    if (lastFocused) lastFocused.focus();
  }

  /* ── Navigate */
  function navigate(direction) {
    const next = cursor + direction;
    if (next < 0 || next >= visibleIndices.length) return;
    cursor = next;
    populate(PHOTOS[visibleIndices[cursor]]);
  }

  /* Event listeners */
  closeBtn.addEventListener("click",  closeLightbox);
  backdrop.addEventListener("click",  closeLightbox);
  prevBtn.addEventListener("click",   () => navigate(-1));
  nextBtn.addEventListener("click",   () => navigate(1));

  /* Keyboard — only active when lightbox is open */
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;

    switch (e.key) {
      case "Escape":     closeLightbox();   break;
      case "ArrowLeft":  navigate(-1);      break;
      case "ArrowRight": navigate(1);       break;
    }
  });

  let touchStartX = 0;

  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener("touchend", (e) => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) < 48) return;
    navigate(delta < 0 ? 1 : -1);
  }, { passive: true });

  /* Prevents Tab from escaping the lightbox panel while it's open */
  lightbox.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || !lightbox.classList.contains("is-open")) return;

    const focusable = Array.from(
      lightbox.querySelectorAll("button:not([disabled]), [tabindex='0']")
    );
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* gallery.js calls this — both scripts share the page scope */
  window.openLightbox = openLightbox;
})();
