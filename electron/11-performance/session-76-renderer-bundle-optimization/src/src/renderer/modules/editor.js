// Heavy module — lazy loaded (simulates code editor)
export function createEditor() {
  const div = document.createElement("div");
  div.style.cssText = "background:#1e1e2e;padding:10px;border-radius:8px;font-family:monospace;min-height:200px";
  div.contentEditable = true;
  div.textContent = "// Type here...\nfunction hello() {\n  console.log('world');\n}";
  return div;
}
