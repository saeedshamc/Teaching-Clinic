export class UnionFind<T> {
  private parent = new Map<T, T>();
  private rank = new Map<T, number>();
  private size = new Map<T, number>();
  constructor(elements?: T[]) {
    if (elements) for (const e of elements) this.add(e);
  }
  add(x: T) {
    if (!this.parent.has(x)) {
      this.parent.set(x, x);
      this.rank.set(x, 0);
      this.size.set(x, 1);
    }
  }
  find(x: T): T {
    this.add(x);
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
    this.size.set(rx, (this.size.get(rx) ?? 0) + (this.size.get(ry) ?? 0));
    if (this.rank.get(rx) === this.rank.get(ry)) this.rank.set(rx, (this.rank.get(rx) ?? 0) + 1);
    return true;
  }
  connected(x: T, y: T): boolean { return this.find(x) === this.find(y); }
  componentSize(x: T): number { return this.size.get(this.find(x)) ?? 0; }
  countComponents(): number {
    const roots = new Set<T>();
    for (const x of this.parent.keys()) roots.add(this.find(x));
    return roots.size;
  }
  getComponents(): T[][] {
    const comps = new Map<T, T[]>();
    for (const x of this.parent.keys()) {
      const root = this.find(x);
      if (!comps.has(root)) comps.set(root, []);
      comps.get(root)!.push(x);
    }
    return [...comps.values()];
  }
}

export function accountsMerge(accounts: string[][]): string[][] {
  const uf = new UnionFind<string>();
  const emailToName = new Map<string, string>();
  for (const account of accounts) {
    const name = account[0];
    const firstEmail = account[1];
    uf.add(firstEmail);
    for (const email of account.slice(1)) {
      uf.add(email);
      uf.union(firstEmail, email);
      emailToName.set(email, name);
    }
  }
  const groups = new Map<string, string[]>();
  // need access to all emails — iterate parent keys via a getter... use components
  // Actually: collect emails from emailToName keys
  for (const email of emailToName.keys()) {
    const root = uf.find(email);
    if (!groups.has(String(root))) groups.set(String(root), []);
    groups.get(String(root))!.push(email);
  }
  const result: string[][] = [];
  for (const [, emails] of groups) {
    const name = emailToName.get(emails[0]) ?? "";
    result.push([name, ...emails.sort()]);
  }
  return result;
}
