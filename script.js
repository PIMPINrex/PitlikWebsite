/* ==========================================
   DARK MODE TOGGLE
========================================== */

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
        document.body.classList.toggle("dark", savedTheme === "dark");
    } else {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

        if (prefersDark.matches) {
            document.body.classList.add("dark");
        }
    }

    themeToggle.textContent =
        document.body.classList.contains("dark")
            ? "☀️"
            : "🌙";

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        const currentTheme =
            document.body.classList.contains("dark")
                ? "dark"
                : "light";

        localStorage.setItem("theme", currentTheme);

        themeToggle.textContent =
            currentTheme === "dark"
                ? "☀️"
                : "🌙";
    });
}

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
