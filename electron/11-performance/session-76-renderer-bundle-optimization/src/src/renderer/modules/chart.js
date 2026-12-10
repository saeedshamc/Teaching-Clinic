// Heavy module — lazy loaded
export function renderChart(data) {
  // Simulates a heavy charting library
  const canvas = document.createElement("canvas");
  canvas.width = 400;
  canvas.height = 200;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#1e1e2e";
  ctx.fillRect(0, 0, 400, 200);
  data.forEach((d, i) => {
    ctx.fillStyle = "#89b4fa";
    const h = d * 2;
    ctx.fillRect(i * 20, 200 - h, 15, h);
  });
  return canvas;
}
