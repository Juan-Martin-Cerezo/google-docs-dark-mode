(() => {
  "use strict";

  const STORAGE_KEY = "gddm_settings_v1";
  const VALID_THEMES = new Set(["obsidian", "midnight", "warm"]);
  const DEFAULTS = {
    enabled: true,
    darkPage: true,
    theme: "obsidian",
    brightness: 90
  };

  function detectApp() {
    const path = window.location.pathname;
    if (path.startsWith("/document")) return "docs";
    if (path.startsWith("/spreadsheets")) return "sheets";
    if (path.startsWith("/presentation")) return "slides";
    if (path.startsWith("/forms")) return "forms";
    return "home";
  }

  function detectView() {
    const path = window.location.pathname;
    if (path.includes("/d/")) return "editor";
    return "home";
  }

  function normalizeSettings(raw) {
    const source = raw && typeof raw === "object" ? raw : {};
    const brightnessNum = Number(source.brightness);
    const brightness = Number.isFinite(brightnessNum)
      ? Math.min(110, Math.max(70, Math.round(brightnessNum)))
      : DEFAULTS.brightness;

    return {
      enabled: typeof source.enabled === "boolean" ? source.enabled : DEFAULTS.enabled,
      darkPage: typeof source.darkPage === "boolean" ? source.darkPage : DEFAULTS.darkPage,
      theme: VALID_THEMES.has(source.theme) ? source.theme : DEFAULTS.theme,
      brightness
    };
  }

  function readCachedSettings() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULTS };
      return normalizeSettings(JSON.parse(raw));
    } catch {
      return { ...DEFAULTS };
    }
  }

  function writeCachedSettings(settings) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota or sandbox errors
    }
  }

  let currentSettings = readCachedSettings();

  function applySettings(settings) {
    const root = document.documentElement;
    if (!root) return;

    root.setAttribute("data-gddm-enabled", String(settings.enabled));
    root.setAttribute("data-gddm-dark-page", String(settings.darkPage));
    root.setAttribute("data-gddm-theme", settings.theme);
    root.setAttribute("data-gddm-app", detectApp());
    root.setAttribute("data-gddm-view", detectView());
    root.style.setProperty("--gddm-page-brightness", settings.brightness + "%");
  }

  function applyAppAttribute() {
    const root = document.documentElement;
    if (root) {
      root.setAttribute("data-gddm-app", detectApp());
      root.setAttribute("data-gddm-view", detectView());
    }
  }

  // Synchronous zero-FOUC bootstrap before first paint
  applySettings(currentSettings);

  // Sync with canonical chrome.storage.local
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(DEFAULTS, (stored) => {
      if (chrome.runtime && chrome.runtime.lastError) return;
      currentSettings = normalizeSettings(stored);
      applySettings(currentSettings);
      writeCachedSettings(currentSettings);
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "local") return;

      const updated = { ...currentSettings };
      let changed = false;

      if (changes.enabled && typeof changes.enabled.newValue === "boolean") {
        updated.enabled = changes.enabled.newValue;
        changed = true;
      }
      if (changes.darkPage && typeof changes.darkPage.newValue === "boolean") {
        updated.darkPage = changes.darkPage.newValue;
        changed = true;
      }
      if (changes.theme && VALID_THEMES.has(changes.theme.newValue)) {
        updated.theme = changes.theme.newValue;
        changed = true;
      }
      if (changes.brightness && Number.isFinite(Number(changes.brightness.newValue))) {
        updated.brightness = Number(changes.brightness.newValue);
        changed = true;
      }

      if (changed) {
        currentSettings = normalizeSettings(updated);
        applySettings(currentSettings);
        writeCachedSettings(currentSettings);
      }
    });
  }

  // Keyboard shortcut: Alt+Shift+D toggles dark mode
  window.addEventListener(
    "keydown",
    (e) => {
      if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === "KeyD") {
        e.preventDefault();
        currentSettings = {
          ...currentSettings,
          enabled: !currentSettings.enabled
        };
        applySettings(currentSettings);
        writeCachedSettings(currentSettings);

        if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
          chrome.storage.local.set({ enabled: currentSettings.enabled });
        }
      }
    },
    true
  );

  // SPA navigation tracking
  window.addEventListener("popstate", applyAppAttribute);
})();
