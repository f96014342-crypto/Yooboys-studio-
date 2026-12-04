import {
  games,
  mods,
  categories
} from "./database.js";

document.addEventListener("DOMContentLoaded", () => {

  // HTML ELEMENTS
  const gameGrid = document.querySelector("#gameGrid");
  const modGrid = document.querySelector("#modGrid");
  const searchInput = document.querySelector("#searchInput");
  const platformFilter = document.querySelector("#platformFilter");
  const filterContainer = document.querySelector("#filters");

  const gameCountEl = document.querySelector("#gameCount");
  const modCountEl = document.querySelector("#modCount");

  const modal = document.querySelector("#gameModal");
  const modalContent = document.querySelector("#modalContent");

  let activeCategory = "All";
  let activePlatform = "All";
  let searchQuery = "";

  // SAFE TEXT
  function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  // STATS COUNTER
  function renderStats() {
    if (gameCountEl) gameCountEl.textContent = String(games.length);
    if (modCountEl) modCountEl.textContent = String(mods.length);
  }

  // PLATFORM MATCH
  function matchesPlatform(itemPlatform = "") {
    if (activePlatform === "All") return true;
    return itemPlatform.toLowerCase().includes(activePlatform.toLowerCase());
  }

  // GAME CARD
  function createGameCard(game) {
    return `
      <article class="hub-card">
        <div class="hub-thumb">
          <img
            src="${escapeHTML(game.image)}"
            alt="${escapeHTML(game.name)}"
            loading="lazy"
            onerror="this.style.display='none'"
          >
          <span class="hub-emoji">${escapeHTML(game.icon)}</span>
        </div>

        <div class="hub-body">
          <div class="hub-top">
            <span class="hub-tag">${escapeHTML(game.category)}</span>
            <h3>${escapeHTML(game.name)}</h3>
          </div>
          <p class="hub-desc">${escapeHTML(game.description)}</p>
          <div class="hub-meta">
            <span>★ ${escapeHTML(game.rating || "9.0/10")}</span>
            <span>↓ ${escapeHTML(game.downloads || "0")}</span>
            <span>${escapeHTML(game.platform || "Game")}</span>
            <span class="hub-badge">${escapeHTML(game.badge || "FREE")}</span>
          </div>
        </div>

        <button type="button" class="hub-action-btn" data-game-id="${game.id}">
          Details
        </button>
      </article>
    `;
  }

  // MOD CARD
  function createModCard(mod) {
    return `
      <article class="hub-card">
        <div class="hub-thumb">
          <img
            src="${escapeHTML(mod.image)}"
            alt="${escapeHTML(mod.name)}"
            loading="lazy"
            onerror="this.style.display='none'"
          >
          <span class="hub-emoji">🛠️</span>
        </div>

        <div class="hub-body">
          <div class="hub-top">
            <span class="hub-tag">${escapeHTML(mod.game)}</span>
            <h3>${escapeHTML(mod.name)}</h3>
          </div>
          <p class="hub-desc">${escapeHTML(mod.description)}</p>
          <div class="hub-meta">
            <span>★ ${escapeHTML(mod.rating || "9.0/10")}</span>
            <span>↓ ${escapeHTML(mod.downloads || "0")}</span>
            <span>${escapeHTML(mod.category)}</span>
            <span class="hub-badge">${escapeHTML(mod.badge || "MOD")}</span>
          </div>
        </div>

        <button type="button" class="hub-action-btn" data-mod-id="${mod.id}">
          Details
        </button>
      </article>
    `;
  }

  // CATEGORY FILTER PILLS
  function renderFilters() {
    if (!filterContainer) return;

    filterContainer.innerHTML = categories.map(category => `
      <button
        type="button"
        class="filter-pill ${category === activeCategory ? "active" : ""}"
        data-category="${escapeHTML(category)}">
        ${escapeHTML(category)}
      </button>
    `).join("");
  }

  // SEARCH AND FILTER GAMES
  function renderGames() {
    if (!gameGrid) return;

    const filteredGames = games.filter(game => {
      const matchesCategory =
        activeCategory === "All" ||
        game.category.toLowerCase() === activeCategory.toLowerCase();

      const matchesSearch =
        !searchQuery ||
        game.name.toLowerCase().includes(searchQuery) ||
        game.category.toLowerCase().includes(searchQuery) ||
        game.description.toLowerCase().includes(searchQuery) ||
        (game.features || []).some(f => f.toLowerCase().includes(searchQuery));

      return matchesCategory && matchesPlatform(game.platform) && matchesSearch;
    });

    gameGrid.innerHTML = filteredGames.length
      ? filteredGames.map(createGameCard).join("")
      : `<div class="empty">No games found!</div>`;
  }

  // SEARCH AND FILTER MODS
  function renderMods() {
    if (!modGrid) return;

    const filteredMods = mods.filter(mod => {
      const matchesCategory =
        activeCategory === "All" ||
        mod.category.toLowerCase() === activeCategory.toLowerCase() ||
        (activeCategory === "GTA Mods" && mod.game.toLowerCase().includes("gta"));

      const matchesSearch =
        !searchQuery ||
        mod.name.toLowerCase().includes(searchQuery) ||
        mod.game.toLowerCase().includes(searchQuery) ||
        mod.category.toLowerCase().includes(searchQuery) ||
        mod.description.toLowerCase().includes(searchQuery) ||
        (mod.features || []).some(f => f.toLowerCase().includes(searchQuery));

      return matchesCategory && matchesPlatform(mod.platform) && matchesSearch;
    });

    modGrid.innerHTML = filteredMods.length
      ? filteredMods.map(createModCard).join("")
      : `<div class="empty">No mods found!</div>`;
  }

  // OPEN MODAL (Storefront Detail Layout)
  function openModal(item, isMod = false) {
    if (!modal || !modalContent) return;

    const downloadUrl = item.downloadUrl || "#";
    const req = item.requirements || {};

    modalContent.innerHTML = `
      <div class="modal-header-row">
        <span class="modal-pill">${escapeHTML(item.badge || "YOOBOYS STUDIO")}</span>
        <span class="modal-score">★ ${escapeHTML(item.rating || "9.0/10")}</span>
      </div>

      <div class="modal-hero">
        <img
          src="${escapeHTML(item.image)}"
          alt="${escapeHTML(item.name)}"
          onerror="this.style.display='none'"
        >
        <div>
          <h2>${escapeHTML(item.name)}</h2>
          <p>${escapeHTML(item.description)}</p>
        </div>
      </div>

      <div class="modal-grid-2">
        <div class="mod-item">
          <h3>Overview &amp; Info</h3>
          <p><strong>Category:</strong> ${escapeHTML(item.category)}</p>
          ${item.platform ? `<p><strong>Platform:</strong> ${escapeHTML(item.platform)}</p>` : ""}
          ${isMod ? `<p><strong>Game:</strong> ${escapeHTML(item.game)}</p>` : ""}
          <p><strong>Version:</strong> ${escapeHTML(item.version)}</p>
          ${!isMod && item.size ? `<p><strong>Size:</strong> ${escapeHTML(item.size)}</p>` : ""}
          <p><strong>Downloads:</strong> ${escapeHTML(item.downloads || "0")}</p>
        </div>

        <div class="mod-item">
          <h3>System Requirements</h3>
          <p><strong>OS:</strong> ${escapeHTML(req.os || "Standard Supported OS")}</p>
          <p><strong>Memory:</strong> ${escapeHTML(req.ram || "4 GB RAM")}</p>
          <p><strong>Storage:</strong> ${escapeHTML(req.storage || "1 GB Free")}</p>
        </div>
      </div>

      <div class="mod-item">
        <h3>Key Features</h3>
        <div class="feature-tags">
          ${(item.features || []).map(f => `<span class="feature-chip">${escapeHTML(f)}</span>`).join("")}
        </div>
      </div>

      ${
        downloadUrl !== "#"
          ? `<a class="primary-btn modal-download-btn"
               href="${escapeHTML(downloadUrl)}"
               target="_blank"
               rel="noopener noreferrer">
               Download Now
             </a>`
          : `<p class="coming-soon">Download link coming soon.</p>`
      }
    `;

    modal.hidden = false;
  }

  // CLOSE MODAL
  function closeModal() {
    if (modal) modal.hidden = true;
  }

  // EVENTS
  filterContainer?.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;
    renderFilters();
    renderGames();
    renderMods();
  });

  platformFilter?.addEventListener("change", event => {
    activePlatform = event.target.value;
    renderGames();
    renderMods();
  });

  searchInput?.addEventListener("input", event => {
    searchQuery = event.target.value.toLowerCase().trim();
    renderGames();
    renderMods();
  });

  document.addEventListener("click", event => {
    const gameButton = event.target.closest("[data-game-id]");
    const modButton = event.target.closest("[data-mod-id]");

    if (gameButton) {
      const game = games.find(item => item.id === Number(gameButton.dataset.gameId));
      if (game) openModal(game, false);
      return;
    }

    if (modButton) {
      const mod = mods.find(item => item.id === Number(modButton.dataset.modId));
      if (mod) openModal(mod, true);
      return;
    }

    if (event.target.closest("[data-close-modal]") || event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });

  // INITIAL RENDER
  renderStats();
  renderFilters();
  renderGames();
  renderMods();

});
    
