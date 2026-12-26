// Same logic as Python two_pointers.py — identical test cases.
export function twoSumSorted(arr: number[], target: number): number[] | null {
  let l = 0, r = arr.length - 1;
  while (l < r) {
    const s = arr[l] + arr[r];
    if (s === target) return [l, r];
    if (s < target) l++; else r--;
  }
  return null;
}

export function threeSum(nums: number[]): number[][] {
  const a = [...nums].sort((x, y) => x - y);
  const res: number[][] = [];
  const n = a.length;
  for (let i = 0; i < n - 2; i++) {
    if (i > 0 && a[i] === a[i - 1]) continue;
    let l = i + 1, r = n - 1;
    while (l < r) {
      const s = a[i] + a[l] + a[r];
      if (s === 0) {
        res.push([a[i], a[l], a[r]]);
        while (l < r && a[l] === a[l + 1]) l++;
        while (l < r && a[r] === a[r - 1]) r--;
        l++; r--;
      } else if (s < 0) l++;
      else r--;
    }
  }
  return res;
}

export function containerWater(height: number[]): number {
  let l = 0, r = height.length - 1, best = 0;
  while (l < r) {
    const area = Math.min(height[l], height[r]) * (r - l);
    best = Math.max(best, area);
    if (height[l] < height[r]) l++; else r--;
  }
  return best;
}

export function isPalindromeTwoPtr(s: string): boolean {
  const t = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let l = 0, r = t.length - 1;
  while (l < r) { if (t[l] !== t[r]) return false; l++; r--; }
  return true;
}

export function removeDuplicates(arr: number[]): number[] {
  if (!arr.length) return [];
  let slow = 0;
  for (let fast = 1; fast < arr.length; fast++) {
    if (arr[fast] !== arr[slow]) { slow++; arr[slow] = arr[fast]; }
  }
  return arr.slice(0, slow + 1);
}

export function sortColors(arr: number[]): number[] {
  let lo = 0, mid = 0, hi = arr.length - 1;
  while (mid <= hi) {
    if (arr[mid] === 0) { [arr[lo], arr[mid]] = [arr[mid], arr[lo]]; lo++; mid++; }
    else if (arr[mid] === 2) { [arr[mid], arr[hi]] = [arr[hi], arr[mid]]; hi--; }
    else mid++;
  }
  return arr;
}
