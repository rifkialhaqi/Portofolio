document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");
  const darkToggle = document.getElementById("dark-toggle");

  // Mobile menu
  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      menu.classList.toggle("hidden");
    });
  }

  // Set icon sesuai mode tersimpan
  if (localStorage.getItem("theme") === "dark") {
    darkToggle.textContent = "☀️";
  } else {
    darkToggle.textContent = "🌙";
  }

  // Toggle dark mode
  darkToggle.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");

    if (document.documentElement.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      darkToggle.textContent = "☀️";
    } else {
      localStorage.setItem("theme", "light");
      darkToggle.textContent = "🌙";
    }
  });
});
