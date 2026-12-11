// Restore the saved theme before the page is painted.
(function () {
  var theme = "battery";

  try {
    theme = JSON.parse(localStorage.getItem("laptopFinderTheme"));
  } catch (error) {
    theme = "battery";
  }

  if (theme === "performance") {
    document.documentElement.setAttribute("data-theme", "performance");
  }
})();
