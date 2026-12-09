// Fuse configuration — run AFTER packaging, BEFORE signing.
// Usage: node fuse.js [path-to-executable]
const { flipFuses, FuseVersion, FuseV1Options } = require("@electron/fuses");
const path = require("path");
const fs = require("fs");

async function main() {
  // Find the packaged executable
  const exePath = process.argv[2] || findExecutable();
  if (!exePath) {
    console.error("No packaged executable found. Run electron-builder first.");
    process.exit(1);
  }

  console.log(`Flipping fuses on: ${exePath}`);

  await flipFuses(exePath, {
    version: FuseVersion.V1,

    // Security-critical fuses for production
    [FuseV1Options.RunAsNode]: false,                          // no ELECTRON_RUN_AS_NODE
    [FuseV1Options.EnableCookieEncryption]: true,              // encrypt cookies
    [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false, // no NODE_OPTIONS injection
    [FuseV1Options.EnableNodeCliInspectArguments]: false,      // no --inspect
    [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true, // verify asar integrity
    [FuseV1Options.OnlyLoadAppFromAsar]: true,                 // only load from asar
    [FuseV1Options.LoadBrowserProcessSpecificV8Snapshot]: true, // dedicated V8 snapshot
    [FuseV1Options.GrantFileProtocolExtraPrivileges]: false,   // restrict file:// privileges
  });

  console.log("Fuses flipped successfully.");
}

function findExecutable() {
  // Try common electron-builder output paths
  const candidates = [
    path.join("dist", "win-unpacked", "session-63-fuses.exe"),
    path.join("dist", "win-unpacked", "Electron.exe"),
    path.join("dist", "mac", "session-63-fuses.app", "Contents", "MacOS", "session-63-fuses"),
    path.join("dist", "linux-unpacked", "session-63-fuses"),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return path.resolve(c);
  }
  return null;
}

main().catch((e) => { console.error(e); process.exit(1); });
