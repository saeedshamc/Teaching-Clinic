import { describe, it, expect } from 'vitest';
import { latLonToVec3, barChartTo3D, scatterTo3D, layoutNetwork, choroplethColor, timeSeriesToRibbon, heatmapTo3D, type DataPoint, type BarData, type NetworkNode, type NetworkEdge } from './dataviz.js';

describe('lat/lon to 3D', () => {
  it('converts equator prime meridian', () => {
    const v = latLonToVec3(0, 0, 1);
    // Should be on sphere surface
    const dist = Math.sqrt(v.x ** 2 + v.y ** 2 + v.z ** 2);
    expect(dist).toBeCloseTo(1, 5);
  });
  it('north pole is at top', () => {
    const v = latLonToVec3(90, 0, 1);
    expect(v.y).toBeCloseTo(1, 5);
  });
});

describe('bar chart', () => {
  it('scales bars to maxHeight', () => {
    const bars: BarData[] = [
      { label: 'A', value: 50 },
      { label: 'B', value: 100 },
      { label: 'C', value: 25 },
    ];
    const result = barChartTo3D(bars, 10);
    expect(result[1].height).toBe(10); // max value
    expect(result[0].height).toBe(5); // half
    expect(result[2].height).toBe(2.5); // quarter
  });
  it('positions bars horizontally', () => {
    const bars: BarData[] = [{ label: 'A', value: 1 }, { label: 'B', value: 2 }];
    const result = barChartTo3D(bars);
    expect(result[0].position.x).not.toBe(result[1].position.x);
  });
});

describe('scatter plot', () => {
  it('maps values to heights', () => {
    const points: DataPoint[] = [
      { id: '1', value: 10 },
      { id: '2', value: 20 },
      { id: '3', value: 30 },
    ];
    const result = scatterTo3D(points, { x: 10, y: 10, z: 10 });
    expect(result[2].y).toBeGreaterThan(result[0].y);
  });
});

describe('network layout', () => {
  it('positions nodes in circle', () => {
    const nodes: NetworkNode[] = [
      { id: 'a', label: 'A', value: 10 },
      { id: 'b', label: 'B', value: 20 },
      { id: 'c', label: 'C', value: 15 },
    ];
    const result = layoutNetwork(nodes, []);
    expect(result.nodes).toHaveLength(3);
    // All nodes should be at different positions
    const positions = result.nodes.map(n => `${n.x},${n.z}`);
    expect(new Set(positions).size).toBe(3);
  });
  it('larger value = larger radius', () => {
    const nodes: NetworkNode[] = [
      { id: 'a', label: 'A', value: 5 },
      { id: 'b', label: 'B', value: 50 },
    ];
    const result = layoutNetwork(nodes, []);
    expect(result.nodes[1].radius).toBeGreaterThan(result.nodes[0].radius);
  });
});

describe('choropleth', () => {
  it('low value = blue, high = red', () => {
    const low = choroplethColor(0, 0, 100);
    const high = choroplethColor(100, 0, 100);
    expect(low).toContain('255'); // blue component high
    expect(high).toContain('255'); // red component high
  });
});

describe('time series ribbon', () => {
  it('creates points along x axis', () => {
    const data = [
      { time: 0, value: 10 },
      { time: 1, value: 20 },
      { time: 2, value: 15 },
    ];
    const result = timeSeriesToRibbon(data);
    expect(result.points).toHaveLength(3);
    expect(result.points[2].x).toBeGreaterThan(result.points[0].x);
  });
});

describe('heatmap', () => {
  it('flattens 2D grid to 3D cells', () => {
    const grid = [[1, 2], [3, 4]];
    const cells = heatmapTo3D(grid);
    expect(cells).toHaveLength(4);
    expect(cells[3].value).toBe(4);
  });
  it('higher value = higher y', () => {
    const cells = heatmapTo3D([[1, 5]]);
    expect(cells[1].y).toBeGreaterThan(cells[0].y);
  });
});
