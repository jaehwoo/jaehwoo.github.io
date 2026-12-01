(() => {
  "use strict";

  const storageKey = "jaehwoo-homepage-theme";
  const root = document.documentElement;
  const deviceTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let mode = readMode();
  let controls;

  function readMode() {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // The picker still works when the browser blocks storage.
    }
    return "auto";
  }

  function refreshTheme() {
    const automatic = mode === "auto";
    const systemMode = deviceTheme.matches ? "dark" : "light";
    root.dataset.theme = automatic ? systemMode : mode;

    if (controls) {
      const { picker, status } = controls;
      picker.value = mode;
      status.hidden = !automatic;
    }
  }

  function attachControls() {
    const settings = document.getElementById("theme-settings");
    const picker = document.getElementById("theme-mode");
    const status = document.getElementById("theme-status");
    controls = { picker, status };

    picker.addEventListener("change", () => {
      mode = picker.value;
      try {
        window.localStorage.setItem(storageKey, mode);
      } catch {
        // The selected mode remains active on this page.
      }
      refreshTheme();
    });
    refreshTheme();
    settings.hidden = false;
  }

  // Apply the palette from the head, before the homepage content paints.
  refreshTheme();
  document.addEventListener("DOMContentLoaded", attachControls, { once: true });
  window.addEventListener("pageshow", refreshTheme);
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey || event.key === null) {
      mode = readMode();
      refreshTheme();
    }
  });
  if (typeof deviceTheme.addEventListener === "function") {
    deviceTheme.addEventListener("change", refreshTheme);
  } else {
    deviceTheme.addListener(refreshTheme);
  }
})();
