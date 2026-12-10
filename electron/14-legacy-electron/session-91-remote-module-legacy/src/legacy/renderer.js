// LEGACY RENDERER — uses remote module
// DO NOT USE IN PRODUCTION

// OLD pattern — direct access to main process modules
const { remote } = require("electron");

// Access dialog from main process
document.getElementById("btn-dialog").onclick = async () => {
  const { dialog } = remote;
  const result = await dialog.showOpenDialog({ properties: ["openFile"] });
  document.getElementById("result").textContent = result.filePaths[0] || "Cancelled";
};

// Access app info
document.getElementById("btn-app").onclick = () => {
  const { app } = remote;
  document.getElementById("result").textContent =
    `App: ${app.getName()} v${app.getVersion()}`;
};

// DANGEROUS: access fs directly
// const fs = remote.require("fs");
// fs.readFileSync("/etc/passwd") — XSS = full file system access!
