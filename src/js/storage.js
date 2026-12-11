const FAVORITES_KEY = "laptopFinderFavorites";
const COMPARE_KEY = "laptopFinderCompare";
const THEME_KEY = "laptopFinderTheme";

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch (error) {
    return [];
  }
}

function writeList(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const getFavorites = () => readList(FAVORITES_KEY);
export const getCompare = () => readList(COMPARE_KEY);
export const isFavorite = (id) => getFavorites().includes(id);

export function getTheme() {
  try {
    return JSON.parse(localStorage.getItem(THEME_KEY)) === "performance"
      ? "performance"
      : "battery";
  } catch (error) {
    return "battery";
  }
}

export const saveTheme = (theme) => localStorage.setItem(THEME_KEY, JSON.stringify(theme));

export function toggleFavorite(id) {
  const favorites = getFavorites();
  const saved = favorites.includes(id);
  const next = saved
    ? favorites.filter((item) => item !== id)
    : favorites.concat(id);

  writeList(FAVORITES_KEY, next);

  if (!saved) {
    return true;
  }

  writeList(COMPARE_KEY, getCompare().filter((item) => item !== id));
  return false;
}

export function toggleCompare(id) {
  const compare = getCompare();

  if (compare.includes(id)) {
    writeList(COMPARE_KEY, compare.filter((item) => item !== id));
    return "";
  }

  if (compare.length >= 4) {
    return "You can compare up to 4 laptops.";
  }

  writeList(COMPARE_KEY, compare.concat(id));
  return "";
}

export function clearFavorites() {
  writeList(FAVORITES_KEY, []);
  writeList(COMPARE_KEY, []);
}
