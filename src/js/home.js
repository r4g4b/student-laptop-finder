import { DATA_ERROR, loadLaptops } from "./api.js";
import { getFavorites } from "./storage.js";
import {
  createCard,
  formatPrice,
  setupFavoriteButtons,
  showMessage,
  showSkeletons,
  startPage
} from "./ui.js";

startPage();

const picks = document.getElementById("topPicks");
const stats = document.getElementById("stats");

async function init() {
  showSkeletons(picks, 3);

  try {
    const laptops = await loadLaptops();
    showStats(laptops);
    showPicks(laptops);
  } catch (error) {
    stats.textContent = "";
    showMessage(picks, DATA_ERROR);
  }
}

function showStats(list) {
  const prices = list.map((laptop) => laptop.price);
  const lowest = prices.reduce((low, price) => Math.min(low, price), prices[0]);
  const brands = list.reduce(
    (names, laptop) => (names.includes(laptop.brand) ? names : names.concat(laptop.brand)),
    []
  );
  const saved = getFavorites().length;

  stats.innerHTML =
    `${list.length} laptops · ${brands.length} brands · from ` +
    `<span class="font-medium text-ink">${formatPrice(lowest)}</span> · ${saved} saved`;
}

function showPicks(list) {
  const topThree = list
    .slice()
    .sort((a, b) => b.batteryHours - a.batteryHours)
    .slice(0, 3);

  picks.innerHTML = topThree.map(createCard).join("");
  setupFavoriteButtons(picks, () => showStats(list));
}

init();
