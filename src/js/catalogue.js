import { DATA_ERROR, loadLaptops } from "./api.js";
import {
  createCard,
  formatPrice,
  setupFavoriteButtons,
  showMessage,
  showSkeletons,
  startPage
} from "./ui.js";

startPage();

const grid = document.getElementById("laptopGrid");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const maxPriceFilter = document.getElementById("maxPriceFilter");
const maxPriceLabel = document.getElementById("maxPriceLabel");
const ramFilter = document.getElementById("ramFilter");
const sortFilter = document.getElementById("sortFilter");

let allLaptops = [];

async function init() {
  showSkeletons(grid, 9);

  try {
    allLaptops = await loadLaptops();
    renderLaptops();
  } catch (error) {
    resultCount.textContent = "";
    showMessage(grid, DATA_ERROR);
  }
}

function renderLaptops() {
  if (allLaptops.length === 0) {
    return;
  }

  const text = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const maxPrice = Number(maxPriceFilter.value);
  const minRam = Number(ramFilter.value);

  const filtered = allLaptops.filter((laptop) => {
    const matchesText =
      laptop.name.toLowerCase().includes(text) ||
      laptop.brand.toLowerCase().includes(text);

    return (
      matchesText &&
      (category === "all" || laptop.category === category) &&
      laptop.price <= maxPrice &&
      laptop.ramGB >= minRam
    );
  });

  const laptops = sortLaptops(filtered);

  resultCount.textContent = laptops.length === 1 ? "1 laptop" : laptops.length + " laptops";

  if (laptops.length === 0) {
    showMessage(grid, "No laptops match your filters.");
    return;
  }

  grid.innerHTML = laptops.map(createCard).join("");
  setupFavoriteButtons(grid);
}

function sortLaptops(list) {
  const sort = sortFilter.value;

  return list.slice().sort((a, b) => {
    if (sort === "price-asc") {
      return a.price - b.price;
    }

    if (sort === "price-desc") {
      return b.price - a.price;
    }

    if (sort === "battery-desc") {
      return b.batteryHours - a.batteryHours;
    }

    if (sort === "battery-asc") {
      return a.batteryHours - b.batteryHours;
    }

    if (sort === "weight-asc") {
      return a.weightKg - b.weightKg;
    }

    return b.weightKg - a.weightKg;
  });
}

searchInput.addEventListener("input", renderLaptops);
categoryFilter.addEventListener("change", renderLaptops);
ramFilter.addEventListener("change", renderLaptops);
sortFilter.addEventListener("change", renderLaptops);

maxPriceFilter.addEventListener("input", () => {
  maxPriceLabel.textContent = formatPrice(Number(maxPriceFilter.value));
  renderLaptops();
});

init();
