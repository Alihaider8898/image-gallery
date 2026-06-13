(function () {
  "use strict";

  const grid        = document.getElementById("galleryGrid");
  const emptyState  = document.getElementById("emptyState");
  const countStrong = document.getElementById("photoCount");

  const state = {
    activeFilter: "all"
  };

  function buildCardHTML(photo, absoluteIndex) {
    return `
      <article
        class="gallery-card"
        role="listitem"
        tabindex="0"
        aria-label="${photo.title}, ${photo.category} photograph by ${photo.photographer}"
        data-index="${absoluteIndex}"
        data-category="${photo.category}"
      >
        <div class="card__thumb">
          <img
            src="${photo.src}"
            alt="${photo.title} — ${photo.location}"
            loading="lazy"
            decoding="async"
            width="800"
            height="600"
          />
          <span class="card__badge" aria-hidden="true">${photo.category}</span>
          <div class="card__overlay" aria-hidden="true">
            <div class="card__expand-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
              </svg>
            </div>
          </div>
        </div>
        <div class="card__body">
          <div class="card__info">
            <h3>${photo.title}</h3>
            <p>${photo.photographer} &middot; ${photo.location}</p>
          </div>
          <span class="card__num" aria-hidden="true">${String(absoluteIndex + 1).padStart(2, "0")}</span>
        </div>
      </article>
    `;
  }

  function renderCards() {
    if (!grid) return;

    grid.innerHTML = PHOTOS.map(buildCardHTML).join("");

    grid.querySelectorAll(".gallery-card").forEach((card, i) => {
      card.style.animationDelay = `${i * 0.055}s`;
    });
  }

  function applyFilter(filter) {
    if (!grid) return;

    let visible = 0;

    grid.querySelectorAll(".gallery-card").forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.dataset.hidden = match ? "false" : "true";
      if (match) visible++;
    });

    if (countStrong) {
      countStrong.textContent = visible;
    }

    if (emptyState) {
      emptyState.classList.toggle("visible", visible === 0);
    }
  }

  const filterNav = document.querySelector(".site-nav[data-role='filters']");
  if (filterNav) {
    filterNav.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;

      const filter = btn.dataset.filter;
      if (filter === state.activeFilter) return;

      state.activeFilter = filter;

      filterNav.querySelectorAll("[data-filter]").forEach((b) => {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });

      applyFilter(filter);
    });
  }

  function handleCardActivation(e) {
    const card = e.target.closest(".gallery-card");
    if (!card) return;

    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    if (e.type === "keydown") e.preventDefault();

    const index = parseInt(card.dataset.index, 10);

    const visibleIndices = [];
    grid.querySelectorAll(".gallery-card:not([data-hidden='true'])").forEach((c) => {
      visibleIndices.push(parseInt(c.dataset.index, 10));
    });

    const posInVisible = visibleIndices.indexOf(index);

    if (typeof openLightbox === "function") {
      openLightbox(visibleIndices, posInVisible);
    }
  }

  if (grid) {
    grid.addEventListener("click",   handleCardActivation);
    grid.addEventListener("keydown", handleCardActivation);
  }

  renderCards();
  applyFilter("all");
})();