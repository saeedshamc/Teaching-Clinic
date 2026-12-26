export function fibMemo(n: number): number {
  const memo = new Map<number, number>();
  function _fib(k: number): number {
    if (k <= 1) return k;
    if (memo.has(k)) return memo.get(k)!;
    const r = _fib(k-1) + _fib(k-2);
    memo.set(k, r);
    return r;
  }
  return _fib(n);
}
export function fibDp(n: number): number {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) { [a, b] = [b, a + b]; }
  return b;
}
export function climbingStairs(n: number): number {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) { [a, b] = [b, a + b]; }
  return b;
}
export function houseRobber(nums: number[]): number {
  if (!nums.length) return 0;
  if (nums.length === 1) return nums[0];
  let prev2 = nums[0], prev1 = Math.max(nums[0], nums[1]);
  for (let i = 2; i < nums.length; i++) {
    [prev2, prev1] = [prev1, Math.max(prev1, prev2 + nums[i])];
  }
  return prev1;
}
export function minCostClimbingStairs(cost: number[]): number {
  if (cost.length === 1) return cost[0];
  let a = cost[0], b = cost[1];
  for (let i = 2; i < cost.length; i++) {
    [a, b] = [b, Math.min(a, b) + cost[i]];
  }
  return Math.min(a, b);
}
export function decodeWays(s: string): number {
  if (!s.length || s[0] === '0') return 0;
  let prev2 = 1, prev1 = 1;
  for (let i = 1; i < s.length; i++) {
    let cur = s[i] !== '0' ? prev1 : 0;
    const two = parseInt(s.substring(i-1, i+1));
    if (two >= 10 && two <= 26) cur += prev2;
    [prev2, prev1] = [prev1, cur];
  }
  return prev1;
}
