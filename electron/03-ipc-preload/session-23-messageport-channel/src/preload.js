const { contextBridge, ipcRenderer } = require("electron");

let messagePort = null;

contextBridge.exposeInMainWorld("port", {
  // درخواست port از main
  connect: () => ipcRenderer.send("request-port"),
  // ارسال پیام از renderer
  send: (data) => {
    if (messagePort) messagePort.postMessage(data);
    else console.warn("Port not connected");
  },
  // دریافت پیام از main
  onMessage: (cb) => {
    if (messagePort) {
      messagePort.onmessage = (e) => cb(e.data);
    }
  },
});

// دریافت port از main
ipcRenderer.on("port", (event) => {
  const [port] = event.ports;
  messagePort = port;
  console.log("[preload] Port received");
  port.onmessage = (e) => {
    // فوروارد به renderer از طریق contextBridge
    window.dispatchEvent(new CustomEvent("port-message", { detail: e.data }));
  };
});
