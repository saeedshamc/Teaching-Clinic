import { Graph } from './graphs.ts';

class MinHeap<T> {
  private h: T[] = [];
  private cmp: (a: T, b: T) => number;
  constructor(cmp: (a: T, b: T) => number) { this.cmp = cmp; }
  push(x: T) { this.h.push(x); this.siftUp(this.h.length - 1); }
  pop(): T | null {
    if (!this.h.length) return null;
    const top = this.h[0], last = this.h.pop()!;
    if (this.h.length) { this.h[0] = last; this.siftDown(0); }
    return top;
  }
  private siftUp(i: number) {
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (this.cmp(this.h[p], this.h[i]) <= 0) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]]; i = p;
    }
  }
  private siftDown(i: number) {
    const n = this.h.length;
    for (;;) {
      const l = 2 * i + 1, r = 2 * i + 2; let m = i;
      if (l < n && this.cmp(this.h[l], this.h[m]) < 0) m = l;
      if (r < n && this.cmp(this.h[r], this.h[m]) < 0) m = r;
      if (m === i) break;
      [this.h[m], this.h[i]] = [this.h[i], this.h[m]]; i = m;
    }
  }
}

export function dijkstra(graph: Graph, start: string | number): Map<string | number, number> {
  const dist = new Map<string | number, number>([[start, 0]]);
  const visited = new Set<string | number>();
  const pq = new MinHeap<[number, string | number]>((a, b) => a[0] - b[0]);
  pq.push([0, start]);
  while (true) {
    const item = pq.pop();
    if (!item) break;
    const [d, u] = item;
    if (visited.has(u)) continue;
    visited.add(u);
    for (const [v, w] of graph.neighbors(u)) {
      if (!visited.has(v) && d + w < (dist.get(v) ?? Infinity)) {
        dist.set(v, d + w);
        pq.push([dist.get(v)!, v]);
      }
    }
  }
  return dist;
}

export function dijkstraPath(graph: Graph, start: string | number, end: string | number): { path: (string | number)[] | null, dist: number } {
  const dist = new Map<string | number, number>([[start, 0]]);
  const parent = new Map<string | number, string | number>();
  const visited = new Set<string | number>();
  const pq = new MinHeap<[number, string | number]>((a, b) => a[0] - b[0]);
  pq.push([0, start]);
  while (true) {
    const item = pq.pop();
    if (!item) break;
    const [d, u] = item;
    if (visited.has(u)) continue;
    visited.add(u);
    if (u === end) break;
    for (const [v, w] of graph.neighbors(u)) {
      if (!visited.has(v) && d + w < (dist.get(v) ?? Infinity)) {
        dist.set(v, d + w);
        parent.set(v, u);
        pq.push([dist.get(v)!, v]);
      }
    }
  }
  if (!dist.has(end)) return { path: null, dist: Infinity };
  const path: (string | number)[] = [end];
  let cur = end;
  while (parent.has(cur)) { cur = parent.get(cur)!; path.push(cur); }
  return { path: path.reverse(), dist: dist.get(end)! };
}

export function bellmanFord(graph: Graph, start: string | number): { dist: Map<string | number, number> | null, hasNegativeCycle: boolean } {
  const dist = new Map<string | number, number>();
  for (const n of graph.nodes) dist.set(n, Infinity);
  dist.set(start, 0);
  const edges: [string | number, string | number, number][] = [];
  for (const u of graph.nodes) {
    for (const [v, w] of graph.neighbors(u)) edges.push([u, v, w]);
  }
  for (let i = 0; i < graph.nodes.size - 1; i++) {
    let changed = false;
    for (const [u, v, w] of edges) {
      if (dist.get(u) !== Infinity && dist.get(u)! + w < (dist.get(v) ?? Infinity)) {
        dist.set(v, dist.get(u)! + w);
        changed = true;
      }
    }
    if (!changed) break;
  }
  for (const [u, v, w] of edges) {
    if (dist.get(u) !== Infinity && dist.get(u)! + w < (dist.get(v) ?? Infinity)) {
      return { dist: null, hasNegativeCycle: true };
    }
  }
  return { dist, hasNegativeCycle: false };
}

export function floydWarshall(graph: Graph): Map<string | number, Map<string | number, number | null>> {
  const nodes = [...graph.nodes];
  const idx = new Map(nodes.map((n, i) => [n, i]));
  const n = nodes.length;
  const INF = Infinity;
  const dist: number[][] = Array.from({ length: n }, () => Array(n).fill(INF));
  for (let i = 0; i < n; i++) dist[i][i] = 0;
  for (const u of graph.nodes) {
    for (const [v, w] of graph.neighbors(u)) {
      dist[idx.get(u)!][idx.get(v)!] = Math.min(dist[idx.get(u)!][idx.get(v)!], w);
    }
  }
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) dist[i][j] = dist[i][k] + dist[k][j];
      }
    }
  }
  const result = new Map<string | number, Map<string | number, number | null>>();
  for (let i = 0; i < n; i++) {
    const row = new Map<string | number, number | null>();
    for (let j = 0; j < n; j++) {
      row.set(nodes[j], dist[i][j] === INF ? null : dist[i][j]);
    }
    result.set(nodes[i], row);
  }
  return result;
}
