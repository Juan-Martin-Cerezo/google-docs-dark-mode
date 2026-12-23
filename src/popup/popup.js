(() => {
  "use strict";

  const VALID_THEMES = new Set(["obsidian", "midnight", "warm"]);
  const DEFAULTS = {
    enabled: true,
    darkPage: true,
    theme: "obsidian",
    brightness: 90
  };

  const statusBadge = document.getElementById("status-badge");
  const toggleEnabled = document.getElementById("toggle-enabled");
  const toggleDarkPage = document.getElementById("toggle-dark-page");
  const darkPageRow = document.getElementById("dark-page-row");
  const themePanel = document.getElementById("theme-panel");
  const brightnessPanel = document.getElementById("brightness-panel");
  const brightnessSlider = document.getElementById("brightness-slider");
  const brightnessValue = document.getElementById("brightness-value");
  const themeButtons = Array.from(document.querySelectorAll(".theme-btn"));

  let state = { ...DEFAULTS };

  function normalize(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const num = Number(src.brightness);
    const brightness = Number.isFinite(num)
      ? Math.min(110, Math.max(70, Math.round(num)))
      : DEFAULTS.brightness;

    return {
      enabled: typeof src.enabled === "boolean" ? src.enabled : DEFAULTS.enabled,
      darkPage: typeof src.darkPage === "boolean" ? src.darkPage : DEFAULTS.darkPage,
      theme: VALID_THEMES.has(src.theme) ? src.theme : DEFAULTS.theme,
      brightness
    };
  }

  function render() {
    toggleEnabled.checked = state.enabled;
    toggleDarkPage.checked = state.darkPage;
    brightnessSlider.value = String(state.brightness);
    brightnessValue.textContent = state.brightness + "%";

    statusBadge.textContent = state.enabled ? "Active" : "Off";
    statusBadge.classList.toggle("badge-active", state.enabled);
    statusBadge.classList.toggle("badge-off", !state.enabled);

    darkPageRow.classList.toggle("row-disabled", !state.enabled);
    themePanel.classList.toggle("panel-disabled", !state.enabled);
    brightnessPanel.classList.toggle("panel-disabled", !state.enabled || !state.darkPage);

    toggleDarkPage.disabled = !state.enabled;
    brightnessSlider.disabled = !state.enabled || !state.darkPage;

    for (const btn of themeButtons) {
      const isSelected = btn.dataset.theme === state.theme;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
      btn.disabled = !state.enabled;
    }
  }

  function updateSetting(patch) {
    state = normalize({ ...state, ...patch });
    render();
    chrome.storage.local.set(patch);
  }

  chrome.storage.local.get(DEFAULTS, (stored) => {
    state = normalize(stored);
    render();
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    const patch = {};
    if (changes.enabled) patch.enabled = changes.enabled.newValue;
    if (changes.darkPage) patch.darkPage = changes.darkPage.newValue;
    if (changes.theme) patch.theme = changes.theme.newValue;
    if (changes.brightness) patch.brightness = changes.brightness.newValue;

    if (Object.keys(patch).length > 0) {
      state = normalize({ ...state, ...patch });
      render();
    }
  });

  toggleEnabled.addEventListener("change", () => {
    updateSetting({ enabled: toggleEnabled.checked });
  });

  toggleDarkPage.addEventListener("change", () => {
    updateSetting({ darkPage: toggleDarkPage.checked });
  });

  for (const btn of themeButtons) {
    btn.addEventListener("click", () => {
      const theme = btn.dataset.theme;
      if (VALID_THEMES.has(theme)) {
        updateSetting({ theme });
      }
    });
  }

  brightnessSlider.addEventListener("input", () => {
    const brightness = Number(brightnessSlider.value);
    state = normalize({ ...state, brightness });
    brightnessValue.textContent = state.brightness + "%";
    chrome.storage.local.set({ brightness: state.brightness });
  });
})();
