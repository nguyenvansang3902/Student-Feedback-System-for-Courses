import { Moon, Sun } from "lucide-react";

export function SkyMotionControl() {
  return (
    <div className="sky-preferences">
      <button type="button" className="ui-focus" data-sky-toggle="">
        <span className="sky-pause">Dừng chuyển động nền</span>
        <span className="sky-resume">Bật chuyển động nền</span>
      </button>
    </div>
  );
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      data-theme-toggle=""
      className="ui-focus ui-interactive grid size-11 shrink-0 cursor-pointer place-items-center rounded-app-control border border-app-control bg-app-surface text-app-ink hover:bg-app-subtle"
    >
      <span className="theme-light-content">
        <Moon aria-hidden="true" className="size-5" />
        <span className="sr-only">Bật chế độ tối</span>
      </span>
      <span className="theme-dark-content">
        <Sun aria-hidden="true" className="size-5" />
        <span className="sr-only">Bật chế độ sáng</span>
      </span>
    </button>
  );
}

// This script runs before paint and uses one delegated listener across route transitions.
export const themeScript = `(() => {
  const root = document.documentElement;
  const key = "sfs-theme";
  try { if (localStorage.getItem(key) === "dark") root.dataset.theme = "dark"; } catch {}
  try { if (localStorage.getItem("sfs-sky-paused") === "1") root.dataset.skyPaused = ""; } catch {}
  document.addEventListener("click", (event) => {
    if (event.target.closest?.("[data-sky-toggle]")) {
      const paused = root.toggleAttribute("data-sky-paused");
      try { localStorage.setItem("sfs-sky-paused", paused ? "1" : "0"); } catch {}
      return;
    }
    if (!event.target.closest?.("[data-theme-toggle]")) return;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.themeSwitching = "";
    root.dataset.theme = theme;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      delete root.dataset.themeSwitching;
    }));
    try { localStorage.setItem(key, theme); } catch {}
  });
})();`;
