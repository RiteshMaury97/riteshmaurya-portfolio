"use client";
export function ThemeToggle() {
  return (
    <button
      className="theme-toggle mono"
      aria-label="Toggle color theme"
      onClick={() => {
        const next = document.documentElement.classList.contains("light")
          ? "dark"
          : "light";
        document.documentElement.classList.toggle("light", next === "light");
        localStorage.setItem("theme", next);
      }}
    >
      THEME / <span aria-hidden="true">◐</span>
    </button>
  );
}
