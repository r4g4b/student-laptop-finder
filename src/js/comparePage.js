import { DATA_ERROR, loadLaptops } from "./api.js";
import { compareRows, getBestValue } from "./compare.js";
import { getCompare, getFavorites, toggleCompare } from "./storage.js";
import { formatPrice, showMessage, startPage } from "./ui.js";

startPage();

const picker = document.getElementById("comparePicker");
const message = document.getElementById("compareMessage");
const tableBox = document.getElementById("compareTable");

let allLaptops = [];

async function init() {
  showTableSkeleton();

  try {
    allLaptops = await loadLaptops();
    renderPage();
  } catch (error) {
    showMessage(tableBox, DATA_ERROR);
  }
}

function showTableSkeleton() {
  tableBox.innerHTML = `
    <div class="animate-pulse rounded-lg border border-line bg-panel p-4" aria-hidden="true">
      <div class="h-8 w-1/3 rounded bg-line"></div>
      <div class="mt-4 h-10 rounded bg-line"></div>
      <div class="mt-2 h-10 rounded bg-line"></div>
      <div class="mt-2 h-10 rounded bg-line"></div>
    </div>
  `;
}

function renderPage() {
  const favorites = getFavorites();
  const saved = allLaptops.filter((laptop) => favorites.includes(laptop.id));
  const selected = getCompare().filter((id) => favorites.includes(id));

  if (saved.length === 0) {
    picker.innerHTML = "";
    tableBox.innerHTML = `
      <p class="message">
        No saved laptops yet.
        <a href="laptops.html" class="font-medium text-accent hover:underline">Browse the catalogue</a>.
      </p>
    `;
    return;
  }

  picker.innerHTML = `
    <h2 class="text-lg font-semibold">Choose 2 to 4 laptops</h2>
    <div class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
      ${saved.map((laptop) => createPick(laptop, selected)).join("")}
    </div>
  `;

  picker.querySelectorAll("input[type=checkbox]").forEach((box) => {
    box.addEventListener("change", () => {
      const limitMessage = toggleCompare(Number(box.value));

      message.textContent = limitMessage;
      renderPage();
    });
  });

  const chosen = saved.filter((laptop) => selected.includes(laptop.id));

  showTable(chosen);
}

function createPick(laptop, selected) {
  const checked = selected.includes(laptop.id) ? "checked" : "";

  return `
    <label class="flex cursor-pointer items-center gap-3 rounded-md border border-line bg-panel px-3 py-2.5 text-sm transition hover:border-accent">
      <input type="checkbox" value="${laptop.id}" ${checked} class="h-4 w-4 accent-accent" />
      <span class="min-w-0 flex-1 truncate font-medium">${laptop.name}</span>
      <span class="text-muted">${formatPrice(laptop.price)}</span>
    </label>
  `;
}

function showTable(chosen) {
  if (chosen.length < 2) {
    showMessage(tableBox, "Select at least two laptops to compare.");
    return;
  }

  const header =
    '<th scope="col">Specification</th>' +
    chosen.map((laptop) => `<th scope="col">${laptop.name}</th>`).join("");

  const rows = compareRows
    .map((row) => {
      const best = getBestValue(chosen, row);

      const cells = chosen
        .map((laptop) => {
          const isBest = best !== null && row.getValue(laptop) === best;

          return `<td class="${isBest ? "best" : ""}">${row.getText(laptop)}</td>`;
        })
        .join("");

      return `
        <tr>
          <th scope="row">${row.label}</th>
          ${cells}
        </tr>
      `;
    })
    .join("");

  tableBox.innerHTML = `
    <div class="overflow-x-auto rounded-lg border border-line bg-panel">
      <table class="compare-table">
        <thead>
          <tr>${header}</tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

init();
