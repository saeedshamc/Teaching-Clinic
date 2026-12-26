export class Stack<T> {
  private items: T[] = [];
  push(x: T) { this.items.push(x); }
  pop(): T | undefined { return this.items.pop(); }
  peek(): T | undefined { return this.items[this.items.length - 1]; }
  isEmpty() { return this.items.length === 0; }
  size() { return this.items.length; }
}
export function nextGreater(nums: number[]): number[] {
  const result = new Array(nums.length).fill(-1); const stack: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) result[stack.pop()!] = nums[i];
    stack.push(i);
  }
  return result;
}
export function dailyTemperatures(temps: number[]): number[] {
  const result = new Array(temps.length).fill(0); const stack: number[] = [];
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[stack[stack.length - 1]] < temps[i]) { const j = stack.pop()!; result[j] = i - j; }
    stack.push(i);
  }
  return result;
}
export function isValidParens(s: string): boolean {
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  const stack: string[] = [];
  for (const c of s) {
    if ('([{'.includes(c)) stack.push(c);
    else if (c in pairs) { if (!stack.length || stack.pop() !== pairs[c]) return false; }
  }
  return stack.length === 0;
}
export function evalRpn(tokens: string[]): number {
  const stack: number[] = [];
  for (const t of tokens) {
    if ('+-*/'.includes(t)) {
      const b = stack.pop()!, a = stack.pop()!;
      stack.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b));
    } else stack.push(parseInt(t));
  }
  return stack[0];
}
export function largestRectangle(heights: number[]): number {
  const stack: Array<[number, number]> = []; let best = 0;
  for (let i = 0; i <= heights.length; i++) {
    const h = i < heights.length ? heights[i] : 0; let start = i;
    while (stack.length && stack[stack.length - 1][1] > h) {
      const [idx, ht] = stack.pop()!; best = Math.max(best, ht * (i - idx)); start = idx;
    }
    stack.push([start, h]);
  }
  return best;
}
export class MinStack {
  private stack: number[] = []; private mins: number[] = [];
  push(x: number) { this.stack.push(x); this.mins.push(this.mins.length ? Math.min(x, this.mins[this.mins.length - 1]) : x); }
  pop() { this.stack.pop(); this.mins.pop(); }
  top() { return this.stack[this.stack.length - 1]; }
  getMin() { return this.mins[this.mins.length - 1]; }
}
