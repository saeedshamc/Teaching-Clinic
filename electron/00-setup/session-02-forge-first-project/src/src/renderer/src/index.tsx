import React from "react";
import { createRoot } from "react-dom/client";

declare global {
  interface Window {
    electronAPI: {
      platform: string;
      versions: { electron: string; chrome: string; node: string };
    };
  }
}

function App() {
  const api = window.electronAPI;
  return (
    <div style={{ fontFamily: "system-ui", padding: 40, color: "#cdd6f4", background: "#1e1e2e", minHeight: "100vh" }}>
      <h1 style={{ color: "#89b4fa" }}>Hello Electron + Forge + React!</h1>
      <p>Platform: {api.platform}</p>
      <p>Electron: {api.versions.electron}</p>
      <p>Chrome: {api.versions.chrome}</p>
      <p>Node: {api.versions.node}</p>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
