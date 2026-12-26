export function reverseInPlace(arr: number[]): number[] {
  let l = 0, r = arr.length - 1;
  while (l < r) { [arr[l], arr[r]] = [arr[r], arr[l]]; l++; r--; }
  return arr;
}
export function rotate(arr: number[], k: number): number[] {
  const n = arr.length; k = ((k % n) + n) % n;
  if (k === 0) return [...arr];
  return [...arr.slice(-k), ...arr.slice(0, n - k)];
}
export function dedupeSorted(arr: number[]): number[] {
  if (!arr.length) return [];
  const out = [arr[0]];
  for (const x of arr.slice(1)) if (x !== out[out.length-1]) out.push(x);
  return out;
}
export function moveZeros(arr: number[]): number[] {
  const nz = arr.filter(x => x !== 0);
  return [...nz, ...Array(arr.length - nz.length).fill(0)];
}
export function maxSubarray(arr: number[]): number {
  let best = arr[0], cur = arr[0];
  for (const x of arr.slice(1)) { cur = Math.max(x, cur + x); best = Math.max(best, cur); }
  return best;
}
export function twoSumSorted(arr: number[], target: number): number[] | null {
  let l = 0, r = arr.length - 1;
  while (l < r) {
    const s = arr[l] + arr[r];
    if (s === target) return [l, r];
    if (s < target) l++; else r--;
  }
  return null;
}
export function isPalindrome(s: string): boolean {
  const t = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  return t === t.split('').reverse().join('');
}
