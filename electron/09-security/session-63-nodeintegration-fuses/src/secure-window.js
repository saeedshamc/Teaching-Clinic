// Reference: the ONLY webPreferences you should ever ship.
// Copy this pattern for every BrowserWindow in production.
const SECURE_WEB_PREFERENCES = {
  // === The security triangle ===
  contextIsolation: true,    // preload runs in separate JS world
  nodeIntegration: false,    // no Node.js APIs in renderer
  sandbox: true,             // OS-level process sandbox

  // === Additional hardening ===
  webSecurity: true,                    // enforce same-origin policy
  allowRunningInsecureContent: false,   // no HTTP content in HTTPS pages
  experimentalFeatures: false,          // no experimental web features
  enableBlinkFeatures: "",              // no extra Blink features
  disableDialogs: false,                // allow native dialogs (alert/confirm)
  navigateOnDragDrop: false,            // don't navigate on file drop
  autoplayPolicy: "document-user-activation-required",
};

module.exports = { SECURE_WEB_PREFERENCES };
