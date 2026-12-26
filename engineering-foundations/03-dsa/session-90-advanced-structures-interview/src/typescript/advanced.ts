export class LRUCache {
  private capacity: number;
  private cache = new Map<number, number>();
  constructor(capacity: number) { this.capacity = capacity; }
  get(key: number): number {
    if (!this.cache.has(key)) return -1;
    const val = this.cache.get(key)!;
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }
  put(key: number, value: number): void {
    if (this.cache.has(key)) this.cache.delete(key);
    this.cache.set(key, value);
    if (this.cache.size > this.capacity) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
  }
}
export function minWindow(s: string, t: string): string {
  if (!s.length || !t.length || s.length < t.length) return "";
  const need = new Map<string, number>();
  for (const ch of t) need.set(ch, (need.get(ch) ?? 0) + 1);
  let missing = need.size;
  let left = 0, formed = 0;
  let bestLen = Infinity, bestStart = 0;
  const windowCounts = new Map<string, number>();
  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    windowCounts.set(char, (windowCounts.get(char) ?? 0) + 1);
    if (windowCounts.get(char) === need.get(char)) formed++;
    while (formed === missing) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const leftChar = s[left];
      windowCounts.set(leftChar, windowCounts.get(leftChar)! - 1);
      if (windowCounts.get(leftChar)! < need.get(leftChar)!) formed--;
      left++;
    }
  }
  return bestLen === Infinity ? "" : s.substring(bestStart, bestStart + bestLen);
}
export function longestConsecutive(nums: number[]): number {
  if (!nums.length) return 0;
  const numSet = new Set(nums);
  let best = 0;
  for (const num of nums) {
    if (!numSet.has(num - 1)) {
      let length = 1;
      while (numSet.has(num + length)) length++;
      best = Math.max(best, length);
    }
  }
  return best;
}
export function slidingWindowMax(nums: number[], k: number): number[] {
  const dq: number[] = [];
  const result: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length && dq[0] <= i - k) dq.shift();
    while (dq.length && nums[dq[dq.length - 1]] < nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) result.push(nums[dq[0]]);
  }
  return result;
}
