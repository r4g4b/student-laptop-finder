import { DATA_ERROR, loadLaptops } from "./api.js";
import { clearFavorites, getFavorites } from "./storage.js";
import {
  createCard,
  formatPrice,
  setupFavoriteButtons,
  showMessage,
  showSkeletons,
  startPage,
  updateFavoriteCount
} from "./ui.js";

startPage();

const summary = document.getElementById("favoritesSummary");
const list = document.getElementById("favoritesList");
const clearButton = document.getElementById("clearButton");

let allLaptops = [];

async function init() {
  showSkeletons(list, 3);

  try {
    allLaptops = await loadLaptops();
    renderFavorites();
  } catch (error) {
    showMessage(list, DATA_ERROR);
  }
}

function renderFavorites() {
  const favorites = getFavorites();
  const saved = allLaptops.filter((laptop) => favorites.includes(laptop.id));

  clearButton.classList.toggle("hidden", saved.length === 0);

  if (saved.length === 0) {
    summary.textContent = "";
    list.innerHTML = `
      <p class="message">
        No saved laptops yet.
        <a href="laptops.html" class="font-medium text-accent hover:underline">Browse the catalogue</a>.
      </p>
    `;
    return;
  }

  const total = saved.reduce((sum, laptop) => sum + laptop.price, 0);
  const average = Math.round(total / saved.length);

  summary.innerHTML =
    `${saved.length} laptops · Total ${formatPrice(total)} · ` +
    `Average ${formatPrice(average)}`;

  list.innerHTML = saved.map(createCard).join("");
  setupFavoriteButtons(list, renderFavorites);
}

clearButton.addEventListener("click", () => {
  clearFavorites();
  updateFavoriteCount();
  renderFavorites();
});

init();
