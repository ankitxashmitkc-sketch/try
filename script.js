const toggleBtn = document.querySelector(".toggle-btn");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    if (toggleBtn) toggleBtn.innerText = "☀️ Light Mode";
  } else {
    document.body.classList.remove("dark");
    if (toggleBtn) toggleBtn.innerText = "🌙 Dark Mode";
  }
}

// toggle when button clicked
function toggleTheme() {
  const isDark = document.body.classList.contains("dark");
  const newTheme = isDark ? "light" : "dark";
  localStorage.setItem("theme", newTheme);
  applyTheme(newTheme);
}

// on page load (remember theme)
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

