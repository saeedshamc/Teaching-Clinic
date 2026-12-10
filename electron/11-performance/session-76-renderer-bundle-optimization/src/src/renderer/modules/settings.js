// Heavy module — lazy loaded (simulates settings panel)
export function renderSettings() {
  const div = document.createElement("div");
  div.innerHTML = `
    <h3>Settings</h3>
    <label><input type="checkbox"> Enable dark mode</label><br>
    <label><input type="checkbox" checked> Enable notifications</label><br>
    <label>Font size: <input type="range" min="8" max="24" value="14"></label>
  `;
  return div;
}
