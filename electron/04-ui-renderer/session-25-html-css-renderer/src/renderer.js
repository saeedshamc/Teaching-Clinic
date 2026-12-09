// Canvas chart ساده
const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");
function resize() { canvas.width = canvas.offsetWidth; canvas.height = 200; draw(); }
function draw() {
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const data = [30, 45, 35, 60, 50, 75, 65, 80, 70, 90];
  ctx.strokeStyle = "#89b4fa"; ctx.lineWidth = 2; ctx.beginPath();
  data.forEach((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - (v / 100) * h;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();
}
window.addEventListener("resize", resize);
document.getElementById("theme-btn").addEventListener("click", () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === "light" ? "dark" : "light";
});
resize();
