import { describe, it, expect } from 'vitest';
import { createBarChart, createLinePath, createPieSegments, createScatterPoints, createGlobePoints, filterByDateRange, aggregateDataset, calculateDelta, type DashboardDataset } from './capstone.js';

const sales: DashboardDataset = {
  id: 'sales', label: 'Sales', values: [10, 25, 15, 30, 20], color: '#4f8ef7',
};

describe('bar chart', () => {
  it('creates bars', () => {
    const { bars, max } = createBarChart(sales, 10);
    expect(bars).toHaveLength(5);
    expect(max).toBe(30);
    expect(bars[3].height).toBeCloseTo(10); // max value scaled to maxHeight
  });
});

describe('line path', () => {
  it('creates SVG path', () => {
    const { path, points } = createLinePath(sales, 10, 5);
    expect(points).toHaveLength(5);
    expect(path).toContain('M');
    expect(path).toContain('L');
  });
});

describe('pie segments', () => {
  it('calculates angles', () => {
    const { segments, total } = createPieSegments(sales, 3);
    expect(total).toBe(100);
    expect(segments).toHaveLength(5);
    const sumAngles = segments.reduce((a, s) => a + s.angle, 0);
    expect(sumAngles).toBeCloseTo(Math.PI * 2, 5);
  });
});

describe('scatter points', () => {
  it('maps to bounds', () => {
    const xs = [1, 2, 3, 4, 5];
    const points = createScatterPoints(sales, xs, { width: 10, height: 5 });
    expect(points).toHaveLength(5);
    expect(points[0].x).toBeCloseTo(-5); // min x maps to -width/2
    expect(points[4].x).toBeCloseTo(5);  // max x maps to +width/2
  });
});

describe('globe points', () => {
  it('converts lat/lng to 3D', () => {
    const points = createGlobePoints([
      { lat: 0, lng: 0, value: 10 },
      { lat: 90, lng: 0, value: 5 },
    ], 5);
    expect(points).toHaveLength(2);
    // North pole should be at top
    expect(points[1].y).toBeCloseTo(5);
  });
});

describe('filtering and aggregation', () => {
  const labels = ['2024-01', '2024-02', '2024-03', '2024-04', '2024-05'];
  it('filters by date range', () => {
    const filtered = filterByDateRange(sales, labels, '2024-02', '2024-04');
    expect(filtered.values).toHaveLength(3);
    expect(filtered.values[0]).toBe(25);
  });
  it('aggregates buckets', () => {
    const agg = aggregateDataset(sales, 2);
    expect(agg.values).toHaveLength(3); // [17.5, 22.5, 20]
    expect(agg.values[0]).toBeCloseTo(17.5);
  });
});

describe('delta calculation', () => {
  it('calculates trend', () => {
    expect(calculateDelta(120, 100)).toEqual({ value: 20, trend: 'up' });
    expect(calculateDelta(80, 100)).toEqual({ value: -20, trend: 'down' });
    expect(calculateDelta(100, 100)).toEqual({ value: 0, trend: 'flat' });
  });
});
