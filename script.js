/* ==========================================
   DARK MODE TOGGLE
========================================== */

// Get the dark mode toggle button
const themeToggle = document.getElementById("themeToggle");

/* ==========================================
   TOGGLE DARK/LIGHT MODE
========================================== */

themeToggle.addEventListener("click", () => {

    // Add or remove the dark mode class
    document.body.classList.toggle("dark");

    /* ==========================================
       UPDATE TOGGLE ICON
    ========================================== */

    themeToggle.textContent =
        document.body.classList.contains("dark")
            ? "☀️" // Show sun icon in dark mode
            : "🌙"; // Show moon icon in light mode
});
