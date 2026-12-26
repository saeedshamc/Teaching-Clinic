import { test } from 'node:test';
import assert from 'node:assert';
import { Graph } from './graphs.ts';
import { dijkstra, dijkstraPath, bellmanFord, floydWarshall } from './shortest.ts';

test('dijkstra', () => {
  const g = new Graph();
  g.addEdge('A', 'B', 4); g.addEdge('A', 'C', 2);
  g.addEdge('B', 'C', 1); g.addEdge('C', 'B', 3);
  g.addEdge('B', 'D', 5); g.addEdge('C', 'D', 8);
  const dist = dijkstra(g, 'A');
  assert.strictEqual(dist.get('A'), 0);
  assert.strictEqual(dist.get('B'), 4);
  assert.strictEqual(dist.get('D'), 9);
});

test('dijkstraPath', () => {
  const g = new Graph();
  g.addEdge('A', 'B', 1); g.addEdge('B', 'C', 2); g.addEdge('A', 'C', 10);
  const { path, dist } = dijkstraPath(g, 'A', 'C');
  assert.deepStrictEqual(path, ['A', 'B', 'C']);
  assert.strictEqual(dist, 3);
});

test('bellmanFord', () => {
  const g = new Graph();
  g.addEdge('A', 'B', -1); g.addEdge('B', 'C', 3); g.addEdge('A', 'C', 4);
  const { dist, hasNegativeCycle } = bellmanFord(g, 'A');
  assert.ok(!hasNegativeCycle);
  assert.strictEqual(dist!.get('C'), 2);
});

test('negativeCycle', () => {
  const g = new Graph();
  g.addEdge('A', 'B', 1); g.addEdge('B', 'C', -3); g.addEdge('C', 'A', 1);
  const { hasNegativeCycle } = bellmanFord(g, 'A');
  assert.ok(hasNegativeCycle);
});

test('floydWarshall', () => {
  const g = new Graph();
  g.addEdge('A', 'B', 3); g.addEdge('B', 'C', 1); g.addEdge('A', 'C', 10);
  const result = floydWarshall(g);
  assert.strictEqual(result.get('A')!.get('C'), 4);
});
