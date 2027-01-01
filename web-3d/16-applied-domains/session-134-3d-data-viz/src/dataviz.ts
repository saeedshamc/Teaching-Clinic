// 3D Data Visualization — globes, charts, graphs, scatter plots.

export interface DataPoint {
  id: string;
  value: number;
  label?: string;
  category?: string;
  position?: { lat: number; lon: number }; // for globes
}

export interface GlobeConfig {
  points: DataPoint[];
  radius: number;
  colorScale: (value: number) => string;
}

// Convert lat/lon to 3D position on sphere
export function latLonToVec3(lat: number, lon: number, radius: number): { x: number; y: number; z: number } {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return {
    x: -radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.cos(phi),
    z: radius * Math.sin(phi) * Math.sin(theta),
  };
}

// Bar chart data → 3D bars
export interface BarData {
  label: string;
  value: number;
  color?: string;
}

export function barChartTo3D(bars: BarData[], maxHeight = 10): { height: number; position: { x: number; z: number } }[] {
  const maxValue = Math.max(...bars.map(b => b.value), 1);
  return bars.map((bar, i) => ({
    height: (bar.value / maxValue) * maxHeight,
    position: { x: i * 2 - bars.length, z: 0 },
  }));
}

// Scatter plot → 3D positions
export function scatterTo3D(points: DataPoint[], bounds: { x: number; y: number; z: number }): { x: number; y: number; z: number; value: number }[] {
  const maxVal = Math.max(...points.map(p => p.value), 1);
  return points.map((p, i) => ({
    x: ((i % 10) / 10 - 0.5) * bounds.x,
    y: (p.value / maxVal) * bounds.y,
    z: (Math.floor(i / 10) / Math.ceil(points.length / 10) - 0.5) * bounds.z,
    value: p.value,
  }));
}

// Network graph → nodes and edges
export interface NetworkNode { id: string; label: string; value: number; }
export interface NetworkEdge { source: string; target: string; weight: number; }

export function layoutNetwork(nodes: NetworkNode[], edges: NetworkEdge[]): { nodes: { id: string; x: number; y: number; z: number; radius: number }[]; edges: { source: string; target: string }[] } {
  // Simple circular layout
  const radius = Math.max(nodes.length * 2, 10);
  const positionedNodes = nodes.map((node, i) => {
    const angle = (i / nodes.length) * Math.PI * 2;
    return {
      id: node.id,
      x: Math.cos(angle) * radius,
      y: (node.value / Math.max(...nodes.map(n => n.value), 1)) * 5,
      z: Math.sin(angle) * radius,
      radius: 0.5 + (node.value / Math.max(...nodes.map(n => n.value), 1)) * 1.5,
    };
  });
  return { nodes: positionedNodes, edges };
}

// Choropleth — color by value
export function choroplethColor(value: number, min: number, max: number): string {
  const t = (value - min) / (max - min || 1);
  // Blue → red gradient
  const r = Math.round(255 * t);
  const b = Math.round(255 * (1 - t));
  return `rgb(${r}, 50, ${b})`;
}

// Time series → 3D ribbon
export function timeSeriesToRibbon(data: { time: number; value: number }[], width = 0.1): { points: { x: number; y: number; z: number }[] } {
  const maxTime = Math.max(...data.map(d => d.time), 1);
  const maxVal = Math.max(...data.map(d => d.value), 1);
  const points = data.map((d, i) => ({
    x: (d.time / maxTime) * 20,
    y: (d.value / maxVal) * 10,
    z: i * width,
  }));
  return { points };
}

// Heatmap grid
export function heatmapTo3D(grid: number[][], cellSize = 1): { x: number; y: number; z: number; value: number }[] {
  const cells: { x: number; y: number; z: number; value: number }[] = [];
  const maxVal = Math.max(...grid.flat(), 1);
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      cells.push({
        x: col * cellSize,
        y: (grid[row][col] / maxVal) * 5,
        z: row * cellSize,
        value: grid[row][col],
      });
    }
  }
  return cells;
}
