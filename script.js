/* ==========================================
   DARK MODE TOGGLE
========================================== */

// Get the dark mode toggle button
const themeToggle = document.getElementById("themeToggle");

/* ==========================================
   LOAD SAVED THEME OR SYSTEM PREFERENCE
========================================== */

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {

    // Use saved preference
    document.body.classList.toggle("dark", savedTheme === "dark");

} else {

    // First visit - use system preference
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

    if (prefersDark.matches) {
        document.body.classList.add("dark");
    }
}

/* ==========================================
   SET INITIAL ICON
========================================== */

themeToggle.textContent =
    document.body.classList.contains("dark")
        ? "☀️"
        : "🌙";

/* ==========================================
   TOGGLE DARK/LIGHT MODE
========================================== */

themeToggle.addEventListener("click", () => {

    // Toggle dark mode
    document.body.classList.toggle("dark");

    // Determine current theme
    const currentTheme =
        document.body.classList.contains("dark")
            ? "dark"
            : "light";

    // Save preference
    localStorage.setItem("theme", currentTheme);

    /* ==========================================
       UPDATE TOGGLE ICON
    ========================================== */

    themeToggle.textContent =
        currentTheme === "dark"
            ? "☀️" // Show sun icon in dark mode
            : "🌙"; // Show moon icon in light mode
});

/* ==========================================
   REVEAL SECTIONS ON SCROLL
========================================== */

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    },
    {
        threshold: 0.25
    }
);

reveals.forEach((section) => {
    revealObserver.observe(section);
});
