import { Graph } from './graphs.ts';

class UnionFind<T> {
  private parent = new Map<T, T>();
  private rank = new Map<T, number>();
  find(x: T): T {
    if (!this.parent.has(x)) { this.parent.set(x, x); this.rank.set(x, 0); }
    if (this.parent.get(x) !== x) {
      this.parent.set(x, this.find(this.parent.get(x)!));
    }
    return this.parent.get(x)!;
  }
  union(x: T, y: T): boolean {
    let rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if ((this.rank.get(rx) ?? 0) < (this.rank.get(ry) ?? 0)) [rx, ry] = [ry, rx];
    this.parent.set(ry, rx);
    if (this.rank.get(rx) === this.rank.get(ry)) this.rank.set(rx, (this.rank.get(rx) ?? 0) + 1);
    return true;
  }
}

export function kruskal(graph: Graph): { edges: [string|number, string|number, number][], totalWeight: number } {
  const edges: [number, string|number, string|number][] = [];
  const seen = new Set<string>();
  for (const u of graph.nodes) {
    for (const [v, w] of graph.neighbors(u)) {
      const key = `${String(u)}-${String(v)}`;
      const rkey = `${String(v)}-${String(u)}`;
      if (!seen.has(key) && !seen.has(rkey)) {
        seen.add(key);
        edges.push([w, u, v]);
      }
    }
  }
  edges.sort((a, b) => a[0] - b[0]);
  const uf = new UnionFind<string|number>();
  const mstEdges: [string|number, string|number, number][] = [];
  let totalWeight = 0;
  for (const [w, u, v] of edges) {
    if (uf.union(u, v)) {
      mstEdges.push([u, v, w]);
      totalWeight += w;
    }
  }
  return { edges: mstEdges, totalWeight };
}

export function prim(graph: Graph, start: string | number): { edges: [string|number, string|number, number][], totalWeight: number } {
  const inMst = new Set<string|number>([start]);
  const pq: [number, string|number, string|number][] = [];
  function push(item: [number, string|number, string|number]) {
    pq.push(item); let i = pq.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (pq[p][0] <= pq[i][0]) break;
      [pq[p], pq[i]] = [pq[i], pq[p]]; i = p;
    }
  }
  function pop(): [number, string|number, string|number] | null {
    if (!pq.length) return null;
    const top = pq[0], last = pq.pop()!;
    if (pq.length) {
      pq[0] = last; let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = 2 * i + 2; let m = i;
        if (l < pq.length && pq[l][0] < pq[m][0]) m = l;
        if (r < pq.length && pq[r][0] < pq[m][0]) m = r;
        if (m === i) break;
        [pq[m], pq[i]] = [pq[i], pq[m]]; i = m;
      }
    }
    return top;
  }
  for (const [v, w] of graph.neighbors(start)) push([w, start, v]);
  const mstEdges: [string|number, string|number, number][] = [];
  let totalWeight = 0;
  while (pq.length) {
    const item = pop();
    if (!item) break;
    const [w, u, v] = item;
    if (inMst.has(v)) continue;
    inMst.add(v);
    mstEdges.push([u, v, w]);
    totalWeight += w;
    for (const [nv, nw] of graph.neighbors(v)) {
      if (!inMst.has(nv)) push([nw, v, nv]);
    }
  }
  return { edges: mstEdges, totalWeight };
}
