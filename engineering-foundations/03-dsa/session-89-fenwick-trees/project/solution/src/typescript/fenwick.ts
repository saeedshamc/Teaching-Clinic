export class FenwickTree {
  private n: number;
  private bit: number[];
  constructor(arr: number[]) {
    this.n = arr.length;
    this.bit = new Array(this.n + 1).fill(0);
    for (let i = 0; i < arr.length; i++) this.add(i + 1, arr[i]);
  }
  private add(idx: number, delta: number) {
    while (idx <= this.n) {
      this.bit[idx] += delta;
      idx += idx & (-idx);
    }
  }
  update(index: number, delta: number) { this.add(index + 1, delta); }
  query(index: number): number {
    let idx = index + 1;
    let result = 0;
    while (idx > 0) {
      result += this.bit[idx];
      idx -= idx & (-idx);
    }
    return result;
  }
  rangeQuery(left: number, right: number): number {
    if (left === 0) return this.query(right);
    return this.query(right) - this.query(left - 1);
  }
}
export class FenwickTree2D {
  private rows: number;
  private cols: number;
  private bit: number[][];
  constructor(matrix: number[][]) {
    this.rows = matrix.length;
    this.cols = matrix[0]?.length ?? 0;
    this.bit = Array.from({ length: this.rows + 1 }, () => new Array(this.cols + 1).fill(0));
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        this.add(i + 1, j + 1, matrix[i][j]);
      }
    }
  }
  private add(i: number, j: number, delta: number) {
    while (i <= this.rows) {
      let jj = j;
      while (jj <= this.cols) {
        this.bit[i][jj] += delta;
        jj += jj & (-jj);
      }
      i += i & (-i);
    }
  }
  update(row: number, col: number, delta: number) { this.add(row + 1, col + 1, delta); }
  query(row: number, col: number): number {
    let i = row + 1, j = col + 1;
    let result = 0;
    while (i > 0) {
      let jj = j;
      while (jj > 0) {
        result += this.bit[i][jj];
        jj -= jj & (-jj);
      }
      i -= i & (-i);
    }
    return result;
  }
  rangeQuery(r1: number, c1: number, r2: number, c2: number): number {
    return this.query(r2, c2) -
      (r1 > 0 ? this.query(r1 - 1, c2) : 0) -
      (c1 > 0 ? this.query(r2, c1 - 1) : 0) +
      (r1 > 0 && c1 > 0 ? this.query(r1 - 1, c1 - 1) : 0);
  }
}
