const button = document.getElementById("theme-toggle");

button.addEventListener("click", function () {
  const page = document.documentElement;
  page.dataset.theme = page.dataset.theme === "night" ? "day" : "night";
});