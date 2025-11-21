(function () {
  const toggle = document.getElementById("themeToggle");
  const label = document.getElementById("themeLabel");
  const root = document.documentElement;

  if (!toggle) return;

  const saved = localStorage.getItem("theme");

  if (saved === "dark") {
    root.classList.add("dark");
    toggle.textContent = "☀️";
    label.textContent = "Light Mode";
  }

  toggle.addEventListener("click", () => {
    root.classList.toggle("dark");

    if (root.classList.contains("dark")) {
      toggle.textContent = "☀️";
      label.textContent = "Light Mode";
      localStorage.setItem("theme", "dark");
    } else {
      toggle.textContent = "🌙";
      label.textContent = "Dark Mode";
      localStorage.setItem("theme", "light");
    }
  });
})();
