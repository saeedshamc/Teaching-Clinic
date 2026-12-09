const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { spawn, execFile } = require("child_process");

let win;
const processes = new Map();

app.whenReady().then(() => {
  win = new BrowserWindow({
    width: 900, height: 650,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile("index.html");
});
app.on("window-all-closed", () => {
  processes.forEach(p => p.kill());
  process.platform !== "darwin" && app.quit();
});

// اجرای Node script
ipcMain.handle("proc:run-node", (e, scriptPath, args = []) => {
  return new Promise((resolve, reject) => {
    const proc = spawn(process.execPath, [scriptPath, ...args], {
      cwd: path.dirname(scriptPath),
    });

    let stdout = "", stderr = "";
    proc.stdout.on("data", d => { stdout += d.toString(); });
    proc.stderr.on("data", d => { stderr += d.toString(); });

    proc.on("close", (code) => {
      resolve({ code, stdout, stderr });
    });
    proc.on("error", reject);
  });
});

// اجرای system command
ipcMain.handle("proc:exec", (e, cmd, args = []) => {
  return new Promise((resolve, reject) => {
    execFile(cmd, args, { timeout: 30000 }, (error, stdout, stderr) => {
      if (error) return reject({ error: error.message, stderr });
      resolve({ stdout, stderr });
    });
  });
});

// Long-running process با streaming
ipcMain.handle("proc:spawn-stream", (e, cmd, args = []) => {
  const id = Date.now().toString();
  const proc = spawn(cmd, args);
  processes.set(id, proc);

  proc.stdout.on("data", d => {
    win?.webContents.send("proc:output", { id, stream: "stdout", data: d.toString() });
  });
  proc.stderr.on("data", d => {
    win?.webContents.send("proc:output", { id, stream: "stderr", data: d.toString() });
  });
  proc.on("close", code => {
    processes.delete(id);
    win?.webContents.send("proc:closed", { id, code });
  });

  return { id };
});

ipcMain.handle("proc:kill", (e, id) => {
  const proc = processes.get(id);
  if (proc) { proc.kill(); processes.delete(id); return "killed"; }
  return "not found";
});
