const storage = chrome.storage.sync;

const DEFAULT_REPLACEMENT = "530A";

const toggle = document.getElementById("toggle");
const activeCard = document.getElementById("active-card");
const replacementInput = document.getElementById("replacement");
const replacementPreview = document.getElementById("replacement-preview");
const saveBtn = document.getElementById("save-btn");
const resetBtn = document.getElementById("reset-btn");
const status = document.getElementById("status");
const advancedToggle = document.getElementById("advanced-toggle");
const advancedBody = document.getElementById("advanced-body");
const footerLabel = document.getElementById("footer-label");

let active = true;

function currentReplacement() {
  return replacementInput.value.trim() || DEFAULT_REPLACEMENT;
}

// Update the right side of the before→after chip to show what's actually applied.
// Only the leading word is swapped; "Account" is preserved from the page.
function renderPreview() {
  replacementPreview.textContent = `${currentReplacement()} Account`;
}

function renderActive() {
  toggle.setAttribute("aria-checked", String(active));
  toggle.classList.toggle("on", active);
  activeCard.classList.toggle("inactive", !active);
  footerLabel.textContent = active ? "Active on every page" : "Paused";
}

function flashStatus(message) {
  status.textContent = message || "Saved! Reload the page to apply.";
  status.classList.remove("hidden");
  setTimeout(() => status.classList.add("hidden"), 3000);
}

// Toggle replacement on/off
toggle.addEventListener("click", () => {
  active = !active;
  renderActive();
  storage.set({ active });
});

// Expand / collapse Advanced
advancedToggle.addEventListener("click", () => {
  const open = advancedBody.classList.toggle("hidden") === false;
  advancedToggle.setAttribute("aria-expanded", String(open));
});

// Save custom replacement → persist and update the preview chip
saveBtn.addEventListener("click", () => {
  const replacement = replacementInput.value.trim();
  storage.set({ replacement }, () => {
    renderPreview();
    flashStatus();
  });
});

// Reset to the default 530A Account
resetBtn.addEventListener("click", () => {
  replacementInput.value = "";
  storage.set({ replacement: "" }, () => {
    renderPreview();
    flashStatus("Reset to 530A. Reload to apply.");
  });
});

// Load saved state
storage.get(["active", "replacement"], (result) => {
  active = result.active !== false;
  if (result.replacement) replacementInput.value = result.replacement;
  renderActive();
  renderPreview();
});

const manifest = chrome.runtime.getManifest();
document.getElementById("version").textContent = `v${manifest.version}`;
