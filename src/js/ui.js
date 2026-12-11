import {
  getFavorites,
  getTheme,
  isFavorite,
  saveTheme,
  toggleFavorite
} from "./storage.js";

export const formatPrice = (price) => "EGP " + price.toLocaleString("en-US");

export const formatCategory = (category) =>
  category === "2-in-1" ? "2-in-1" : category.charAt(0).toUpperCase() + category.slice(1);

export const showSkeletons = (container, count) => {
  const skeleton = `
    <div class="animate-pulse rounded-lg border border-line bg-panel" aria-hidden="true">
      <div class="h-40 w-full rounded-t-lg bg-line"></div>
      <div class="space-y-3 p-4">
        <div class="h-3 w-16 rounded bg-line"></div>
        <div class="h-5 w-3/4 rounded bg-line"></div>
        <div class="h-5 w-24 rounded bg-line"></div>
        <div class="space-y-2 pt-1">
          <div class="h-3 w-full rounded bg-line"></div>
          <div class="h-3 w-5/6 rounded bg-line"></div>
          <div class="h-3 w-4/5 rounded bg-line"></div>
          <div class="h-3 w-5/6 rounded bg-line"></div>
          <div class="h-3 w-3/4 rounded bg-line"></div>
        </div>
        <div class="flex gap-2 pt-2">
          <div class="h-9 flex-1 rounded-md bg-line"></div>
          <div class="h-9 flex-1 rounded-md bg-line"></div>
        </div>
      </div>
    </div>
  `;

  let html = "";

  for (let i = 0; i < count; i++) {
    html += skeleton;
  }

  container.innerHTML = html;
};

export function startPage() {
  applyTheme();
  setupThemeButton();
  setupNavToggle();
  updateFavoriteCount();
}

export function applyTheme() {
  const theme = getTheme();
  const button = document.getElementById("themeButton");

  document.documentElement.setAttribute("data-theme", theme);

  if (button !== null) {
    button.textContent = theme === "performance" ? "Battery saver" : "Performance";
    button.setAttribute(
      "aria-label",
      theme === "performance"
        ? "Switch to battery saver mode"
        : "Switch to performance mode"
    );
  }
}

export function setupThemeButton() {
  const button = document.getElementById("themeButton");

  if (button === null) {
    return;
  }

  button.addEventListener("click", () => {
    const next = getTheme() === "performance" ? "battery" : "performance";
    saveTheme(next);
    applyTheme();
  });
}

export function setupNavToggle() {
  const button = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");

  if (button === null || nav === null) {
    return;
  }

  button.addEventListener("click", () => {
    const open = nav.classList.toggle("open");

    button.textContent = open ? "Close" : "Menu";
    button.setAttribute("aria-expanded", open);
  });
}

export function updateFavoriteCount() {
  const counter = document.getElementById("favCount");

  if (counter !== null) {
    counter.textContent = getFavorites().length;
  }
}

export function createCard(laptop) {
  const saved = isFavorite(laptop.id);

  return `
    <article class="card flex flex-col">
      <a
        href="details.html?id=${laptop.id}"
        class="rounded-t-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <img
          src="${laptop.image}"
          alt="${laptop.name}"
          class="h-40 w-full rounded-t-lg object-cover"
          loading="lazy"
        />
      </a>

      <div class="flex flex-1 flex-col p-4">
        <p class="text-xs font-medium uppercase tracking-wide text-muted">${laptop.brand}</p>
        <h3 class="mt-1 font-semibold leading-snug">
          <a href="details.html?id=${laptop.id}" class="hover:text-accent">${laptop.name}</a>
        </h3>
        <p class="mt-1 text-lg font-semibold text-accent">${formatPrice(laptop.price)}</p>

        <dl class="mt-3 grid grid-cols-[3.75rem_1fr] gap-x-3 gap-y-1.5 text-sm">
          <dt class="text-muted">CPU</dt>
          <dd>${laptop.cpu}</dd>
          <dt class="text-muted">RAM</dt>
          <dd>${laptop.ramGB} GB</dd>
          <dt class="text-muted">Storage</dt>
          <dd>${laptop.storageGB} GB</dd>
          <dt class="text-muted">Battery</dt>
          <dd>${laptop.batteryHours} hours</dd>
          <dt class="text-muted">Screen</dt>
          <dd>${laptop.screenInches} in</dd>
        </dl>

        <div class="mt-auto flex gap-2 pt-4">
          <a href="details.html?id=${laptop.id}" class="btn flex-1">Details</a>
          <button
            type="button"
            class="${saved ? "btn" : "btn btn-primary"} flex-1"
            data-favorite="${laptop.id}"
            aria-pressed="${saved}"
          >${saved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </article>
  `;
}

export function setupFavoriteButtons(container, onChange) {
  const buttons = container.querySelectorAll("[data-favorite]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.favorite);
      const saved = toggleFavorite(id);

      button.textContent = saved ? "Saved" : "Save";
      button.className = saved ? "btn flex-1" : "btn btn-primary flex-1";
      button.setAttribute("aria-pressed", saved);
      updateFavoriteCount();

      if (onChange) {
        onChange();
      }
    });
  });
}

export function showMessage(container, text) {
  container.innerHTML = `<p class="message">${text}</p>`;
}
