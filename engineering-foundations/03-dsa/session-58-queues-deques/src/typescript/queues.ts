export class Queue<T> {
  private items: T[] = []; private head = 0;
  enqueue(x: T) { this.items.push(x); }
  dequeue(): T | undefined { return this.head < this.items.length ? this.items[this.head++] : undefined; }
  peek(): T | undefined { return this.items[this.head]; }
  isEmpty() { return this.head >= this.items.length; }
  size() { return this.items.length - this.head; }
}
export function maxSlidingWindow(nums: number[], k: number): number[] {
  const dq: number[] = []; const result: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (dq[0] <= i - k) dq.shift();
    if (i >= k - 1) result.push(nums[dq[0]]);
  }
  return result;
}
export class CircularBuffer<T> {
  private buf: T[]; private head = 0; private tail = 0; private sizeN = 0;
  private cap: number;
  constructor(cap: number) { this.cap = cap; this.buf = new Array(cap); }
  push(x: T): boolean {
    if (this.sizeN === this.cap) return false;
    this.buf[this.tail] = x; this.tail = (this.tail + 1) % this.cap; this.sizeN++; return true;
  }
  pop(): T | undefined {
    if (!this.sizeN) return undefined;
    const x = this.buf[this.head]; this.head = (this.head + 1) % this.cap; this.sizeN--; return x;
  }
  isFull() { return this.sizeN === this.cap; }
}
class MinHeap {
  private h: number[] = [];
  push(x: number) { this.h.push(x); this.bubbleUp(this.h.length - 1); }
  pop(): number | undefined {
    if (!this.h.length) return undefined;
    const top = this.h[0], last = this.h.pop()!;
    if (this.h.length) { this.h[0] = last; this.bubbleDown(0); }
    return top;
  }
  peek() { return this.h[0]; }
  get size() { return this.h.length; }
  private bubbleUp(i: number) { while (i > 0) { const p = (i - 1) >> 1; if (this.h[p] <= this.h[i]) break; [this.h[p], this.h[i]] = [this.h[i], this.h[p]]; i = p; } }
  private bubbleDown(i: number) {
    const n = this.h.length;
    for (;;) {
      const l = 2*i+1, r = 2*i+2; let m = i;
      if (l < n && this.h[l] < this.h[m]) m = l;
      if (r < n && this.h[r] < this.h[m]) m = r;
      if (m === i) break;
      [this.h[m], this.h[i]] = [this.h[i], this.h[m]]; i = m;
    }
  }
}
export function kthLargest(nums: number[], k: number): number | null {
  const heap = new MinHeap();
  for (const x of nums) {
    if (heap.size < k) heap.push(x);
    else if (x > heap.peek()!) { heap.pop(); heap.push(x); }
  }
  return heap.size ? heap.peek()! : null;
}
export function bfsLevels(graph: Record<number, number[]>, start: number): number[][] {
  const visited = new Set([start]); const q = [start]; const levels: number[][] = [];
  while (q.length) {
    const size = q.length; const level: number[] = [];
    for (let i = 0; i < size; i++) {
      const node = q.shift()!; level.push(node);
      for (const nb of graph[node] || []) if (!visited.has(nb)) { visited.add(nb); q.push(nb); }
    }
    levels.push(level);
  }
  return levels;
}
