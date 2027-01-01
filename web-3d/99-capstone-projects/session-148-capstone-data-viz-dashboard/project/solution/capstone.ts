// Capstone: 3D Data Visualization Dashboard — charts, graphs, filters, real-time.

export interface DashboardMetric {
  id: string;
  label: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'flat';
  trendValue: number;
}

export interface DashboardDataset {
  id: string;
  label: string;
  values: number[];
  color: string;
}

export interface DashboardConfig {
  title: string;
  subtitle?: string;
  metrics: DashboardMetric[];
  datasets: DashboardDataset[];
  chartType: 'bar' | 'line' | 'pie' | 'scatter';
  refreshInterval: number; // ms
}

// Generate bar chart data for 3D scene
export function createBarChart(dataset: DashboardDataset, maxHeight: number = 10): {
  bars: { x: number; height: number; color: string }[];
  max: number;
  scale: number;
} {
  const max = Math.max(...dataset.values);
  const scale = max > 0 ? maxHeight / max : 1;
  const width = dataset.values.length * 1.5;

  const bars = dataset.values.map((v, i) => ({
    x: i * 1.5,
    height: v * scale,
    color: dataset.color,
  }));

  return { bars, max, scale };
}

// Generate line chart path points
export function createLinePath(dataset: DashboardDataset, width: number = 10, height: number = 5): {
  points: { x: number; y: number }[];
  path: string;
} {
  const max = Math.max(...dataset.values);
  const min = Math.min(...dataset.values);
  const range = max - min || 1;
  const stepX = width / (dataset.values.length - 1);

  const points = dataset.values.map((v, i) => ({
    x: i * stepX,
    y: ((v - min) / range) * height,
  }));

  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  return { points, path };
}

// Pie chart segments for 3D pie
export function createPieSegments(dataset: DashboardDataset, radius: number = 3): {
  segments: { angle: number; value: number; color: string }[];
  total: number;
} {
  const total = dataset.values.reduce((a, b) => a + b, 0);
  let angle = 0;
  const segments = dataset.values.map(v => {
    const segmentAngle = (v / total) * Math.PI * 2;
    const seg = { angle: segmentAngle, value: v, color: dataset.color };
    angle += segmentAngle;
    return seg;
  });
  return { segments, total };
}

// Scatter plot points
export function createScatterPoints(
  dataset: DashboardDataset,
  xValues: number[],
  bounds: { width: number; height: number }
): { x: number; y: number; z: number; color: string }[] {
  const maxX = Math.max(...xValues);
  const minX = Math.min(...xValues);
  const maxY = Math.max(...dataset.values);
  const minY = Math.min(...dataset.values);
  const rangeX = maxX - minX || 1;
  const rangeY = maxY - minY || 1;

  return dataset.values.map((v, i) => ({
    x: ((xValues[i] - minX) / rangeX) * bounds.width - bounds.width / 2,
    y: ((v - minY) / rangeY) * bounds.height,
    z: 0,
    color: dataset.color,
  }));
}

// Globe points for geo data
export function createGlobePoints(
  locations: { lat: number; lng: number; value: number }[],
  radius: number = 5
): { x: number; y: number; z: number; value: number }[] {
  return locations.map(loc => {
    const phi = (90 - loc.lat) * (Math.PI / 180);
    const theta = (loc.lng + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return { x, y, z, value: loc.value };
  });
}

// Filter datasets by date range
export function filterByDateRange(
  dataset: DashboardDataset,
  labels: string[],
  startDate: string,
  endDate: string
): DashboardDataset {
  const filtered: number[] = [];
  const filteredLabels: string[] = [];
  dataset.values.forEach((v, i) => {
    const label = labels[i];
    if (label >= startDate && label <= endDate) {
      filtered.push(v);
      filteredLabels.push(label);
    }
  });
  return { ...dataset, values: filtered };
}

// Aggregate data
export function aggregateDataset(dataset: DashboardDataset, bucketSize: number): DashboardDataset {
  const buckets: number[] = [];
  for (let i = 0; i < dataset.values.length; i += bucketSize) {
    const chunk = dataset.values.slice(i, i + bucketSize);
    buckets.push(chunk.reduce((a, b) => a + b, 0) / chunk.length);
  }
  return { ...dataset, values: buckets };
}

// Calculate KPI deltas
export function calculateDelta(current: number, previous: number): { value: number; trend: 'up' | 'down' | 'flat' } {
  const delta = current - previous;
  const pct = previous !== 0 ? (delta / previous) * 100 : 0;
  return {
    value: Math.round(pct * 10) / 10,
    trend: delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat',
  };
}
