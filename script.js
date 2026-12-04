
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
  const filterContainer = document.querySelector("#filters");

  const modal = document.querySelector("#gameModal");
  const modalContent = document.querySelector("#modalContent");

  let activeCategory = "All";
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

  // GAME CARD
  function createGameCard(game) {
    return `
      <div class="game-card">
        <div class="cover">
          <img
            src="${escapeHTML(game.image)}"
            alt="${escapeHTML(game.name)}"
            onerror="this.style.display='none'"
          >
          <span class="icon">${escapeHTML(game.icon)}</span>
          <span class="cover-label">${escapeHTML(game.category)}</span>
        </div>

        <div class="card-info">
          <h3>${escapeHTML(game.name)}</h3>
          <p>${escapeHTML(game.description)}</p>
          <button class="card-btn"
            data-game-id="${game.id}">
            View Details
          </button>
        </div>
      </div>
    `;
  }

  // MOD CARD
  function createModCard(mod) {
    return `
      <div class="game-card">
        <div class="cover">
          <img
            src="${escapeHTML(mod.image)}"
            alt="${escapeHTML(mod.name)}"
            onerror="this.style.display='none'"
          >
          <span class="icon">🛠️</span>
          <span class="cover-label">${escapeHTML(mod.category)}</span>
        </div>

        <div class="card-info">
          <h3>${escapeHTML(mod.name)}</h3>
          <p>${escapeHTML(mod.description)}</p>
          <button class="card-btn"
            data-mod-id="${mod.id}">
            View Details
          </button>
        </div>
      </div>
    `;
  }

  // CATEGORY FILTER
  function renderFilters() {
    if (!filterContainer) return;

    filterContainer.innerHTML = categories.map(category => `
      <button
        class="${category === activeCategory ? "active" : ""}"
        data-category="${escapeHTML(category)}">
        ${escapeHTML(category)}
      </button>
    `).join("");
  }

  // SEARCH AND FILTER
  function renderGames() {
    if (!gameGrid) return;

    const filteredGames = games.filter(game => {
      const matchesCategory =
        activeCategory === "All" ||
        game.category.toLowerCase() === activeCategory.toLowerCase();

      const matchesSearch =
        game.name.toLowerCase().includes(searchQuery) ||
        game.category.toLowerCase().includes(searchQuery) ||
        game.description.toLowerCase().includes(searchQuery);

      return matchesCategory && matchesSearch;
    });

    gameGrid.innerHTML = filteredGames.length
      ? filteredGames.map(createGameCard).join("")
      : `<div class="empty">No games found!</div>`;
  }

  // RENDER MODS
  function renderMods() {
    if (!modGrid) return;

    const filteredMods = mods.filter(mod => {
      const matchesCategory =
        activeCategory === "All" ||
        mod.category.toLowerCase() === activeCategory.toLowerCase();

      const matchesSearch =
        mod.name.toLowerCase().includes(searchQuery) ||
        mod.game.toLowerCase().includes(searchQuery) ||
        mod.category.toLowerCase().includes(searchQuery) ||
        mod.description.toLowerCase().includes(searchQuery);

      return matchesCategory && matchesSearch;
    });

    modGrid.innerHTML = filteredMods.length
      ? filteredMods.map(createModCard).join("")
      : `<div class="empty">No mods found!</div>`;
  }

  // OPEN MODAL
  function openModal(item, isMod = false) {
    if (!modal || !modalContent) return;

    const downloadUrl = item.downloadUrl || "#";

    modalContent.innerHTML = `
      <h2>${escapeHTML(item.name)}</h2>

      <p>${escapeHTML(item.description)}</p>

      <div class="mod-item">
        <h3>Information</h3>
        <p>Category: ${escapeHTML(item.category)}</p>
        ${isMod ? `<p>Game: ${escapeHTML(item.game)}</p>` : ""}
        <p>Version: ${escapeHTML(item.version)}</p>
        ${!isMod ? `<p>Size: ${escapeHTML(item.size)}</p>` : ""}
      </div>

      <div class="mod-item">
        <h3>Features</h3>
        <p>${(item.features || []).map(escapeHTML).join(", ")}</p>
      </div>

      ${
        downloadUrl !== "#"
          ? `<a class="primary-btn"
               href="${escapeHTML(downloadUrl)}"
               target="_blank"
               rel="noopener noreferrer">
               Download
             </a>`
          : `<p>Download link coming soon.</p>`
      }
    `;

    modal.hidden = false;
  }

  // CLOSE MODAL
  function closeModal() {
    if (modal) modal.hidden = true;
  }

  // FILTER BUTTON CLICK
  filterContainer?.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;

    renderFilters();
    renderGames();
    renderMods();
  });

  // GAME AND MOD BUTTON CLICK
  document.addEventListener("click", event => {
    const gameButton = event.target.closest("[data-game-id]");
    const modButton = event.target.closest("[data-mod-id]");

    if (gameButton) {
      const game = games.find(
        item => item.id === Number(gameButton.dataset.gameId)
      );

      if (game) openModal(game);
    }

    if (modButton) {
      const mod = mods.find(
        item => item.id === Number(modButton.dataset.modId)
      );

      if (mod) openModal(mod, true);
    }

    if (event.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  // SEARCH
  searchInput?.addEventListener("input", event => {
    searchQuery = event.target.value.toLowerCase().trim();

    renderGames();
    renderMods();
  });

  // ESCAPE KEY
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });

  // INITIAL RENDER
  renderFilters();
  renderGames();
  renderMods();

});
    
