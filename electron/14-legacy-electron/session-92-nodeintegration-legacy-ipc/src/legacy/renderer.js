// LEGACY RENDERER — uses send/sendSync
// DO NOT USE IN PRODUCTION

const { ipcRenderer } = window.ipcRenderer;

// send + on pattern (async but complex)
document.getElementById("btn-send").onclick = () => {
  ipcRenderer.send("get-app-name");
  ipcRenderer.on("app-name", (event, name) => {
    document.getElementById("result").textContent = `App: ${name}`;
  });
};

// sendSync pattern (BLOCKING — bad!)
document.getElementById("btn-sync").onclick = () => {
  const version = ipcRenderer.sendSync("get-app-version-sync");
  document.getElementById("result").textContent = `Version: ${version}`;
};

// nodeIntegration gives direct access
document.getElementById("btn-node").onclick = () => {
  const fs = require("fs"); // UNSAFE!
  document.getElementById("result").textContent = "fs module loaded!";
};
