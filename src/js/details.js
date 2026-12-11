import { DATA_ERROR, findLaptopById, loadLaptops } from "./api.js";
import {
  getCompare,
  isFavorite,
  toggleCompare,
  toggleFavorite
} from "./storage.js";
import {
  formatCategory,
  formatPrice,
  showMessage,
  startPage,
  updateFavoriteCount
} from "./ui.js";

startPage();

const details = document.getElementById("details");
const laptopId = new URLSearchParams(window.location.search).get("id");

async function init() {
  showDetailsSkeleton();

  try {
    const laptops = await loadLaptops();
    const laptop = findLaptopById(laptops, laptopId);

    if (laptop === undefined) {
      details.innerHTML = `
        <p class="message">
          That laptop was not found.
          <a href="laptops.html" class="font-medium text-accent hover:underline">Back to all laptops</a>.
        </p>
      `;
      return;
    }

    showLaptop(laptop);
  } catch (error) {
    showMessage(details, DATA_ERROR);
  }
}

function showDetailsSkeleton() {
  details.innerHTML = `
    <div class="grid gap-6 lg:grid-cols-2" aria-hidden="true">
      <div class="h-80 animate-pulse rounded-lg border border-line bg-panel"></div>
      <div class="animate-pulse rounded-lg border border-line bg-panel p-6">
        <div class="h-3 w-28 rounded bg-line"></div>
        <div class="mt-3 h-8 w-3/4 rounded bg-line"></div>
        <div class="mt-3 h-6 w-32 rounded bg-line"></div>
        <div class="mt-5 h-16 rounded bg-line"></div>
        <div class="mt-6 h-10 w-full rounded-md bg-line"></div>
      </div>
    </div>
  `;
}

function showLaptop(item) {
  const saved = isFavorite(item.id);
  const comparing = getCompare().includes(item.id);

  document.title = item.name + " - Student Laptop Finder";

  details.innerHTML = `
    <div class="grid items-start gap-6 lg:grid-cols-2">
      <div class="card overflow-hidden">
        <img
          src="${item.image}"
          alt="${item.name}"
          class="h-full min-h-72 w-full object-cover"
        />
      </div>

      <div class="card p-6">
        <p class="text-sm text-muted">${item.brand} · ${formatCategory(item.category)}</p>
        <h1 class="mt-1 text-3xl font-bold">${item.name}</h1>
        <p class="mt-2 text-2xl font-semibold text-accent">${formatPrice(item.price)}</p>
        <p class="mt-4 text-muted">${item.description}</p>

        <div class="mt-6 flex flex-col gap-2 sm:flex-row">
          <button id="saveButton" type="button" class="btn btn-primary" aria-pressed="${saved}">
            Save to favorites
          </button>
          <button id="compareButton" type="button" class="btn" aria-pressed="${comparing}">
            Add to comparison
          </button>
        </div>

        <p id="detailsMessage" class="mt-3 text-sm text-muted" role="status"></p>
      </div>
    </div>

    <h2 class="mt-8 text-xl font-semibold">Specifications</h2>
    <div class="mt-3 overflow-x-auto rounded-lg border border-line bg-panel">
      <table class="spec-table">
        <tbody>
          ${createSpecRows(item)}
        </tbody>
      </table>
    </div>
  `;

  const saveButton = document.getElementById("saveButton");
  const compareButton = document.getElementById("compareButton");
  const message = document.getElementById("detailsMessage");

  updateSaveButton(saveButton, saved);
  updateCompareButton(compareButton, comparing);

  saveButton.addEventListener("click", () => {
    const nowSaved = toggleFavorite(item.id);

    updateSaveButton(saveButton, nowSaved);
    updateFavoriteCount();

    if (!nowSaved) {
      updateCompareButton(compareButton, false);
    }
  });

  compareButton.addEventListener("click", () => {
    if (!isFavorite(item.id)) {
      toggleFavorite(item.id);
      updateSaveButton(saveButton, true);
      updateFavoriteCount();
    }

    const limitMessage = toggleCompare(item.id);
    const nowComparing = getCompare().includes(item.id);

    updateCompareButton(compareButton, nowComparing);
    message.textContent =
      limitMessage || (nowComparing ? "Added to comparison." : "Removed from comparison.");
  });
}

function updateSaveButton(button, saved) {
  button.textContent = saved ? "Saved to favorites" : "Save to favorites";
  button.className = saved ? "btn text-accent" : "btn btn-primary";
  button.setAttribute("aria-pressed", saved);
}

function updateCompareButton(button, comparing) {
  button.textContent = comparing ? "Remove from comparison" : "Add to comparison";
  button.className = comparing ? "btn text-accent" : "btn";
  button.setAttribute("aria-pressed", comparing);
}

function createSpecRows(item) {
  const rows = [
    ["Name", item.name],
    ["Brand", item.brand],
    ["Price", formatPrice(item.price)],
    ["Category", formatCategory(item.category)],
    ["CPU", item.cpu],
    ["RAM", item.ramGB + " GB"],
    ["Storage", item.storageGB + " GB"],
    ["Battery life", item.batteryHours + " hours"],
    ["Weight", item.weightKg + " kg"],
    ["Screen", item.screenInches + " inches"],
    ["Laptop ID", item.id]
  ];

  return rows
    .map(
      (row) => `
        <tr>
          <th scope="row">${row[0]}</th>
          <td>${row[1]}</td>
        </tr>
      `
    )
    .join("");
}

init();
