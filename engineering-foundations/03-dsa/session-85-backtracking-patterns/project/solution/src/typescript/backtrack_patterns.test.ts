import { test } from 'node:test';
import assert from 'node:assert';
import { wordSearch, solveSudoku, letterCombinations, mazeSolve } from './backtrack_patterns.ts';

test('wordSearch', () => {
  const board = [['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']];
  assert.ok(wordSearch(board, 'ABCCED'));
  assert.ok(!wordSearch(board, 'ABCB'));
});

test('sudoku', () => {
  const board = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0], [6, 0, 0, 1, 9, 5, 0, 0, 0], [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3], [4, 0, 0, 8, 0, 3, 0, 0, 1], [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0], [0, 0, 0, 4, 1, 9, 0, 0, 5], [0, 0, 0, 0, 8, 0, 0, 7, 9]
  ];
  assert.ok(solveSudoku(board));
  for (const row of board) assert.deepStrictEqual([...row].sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
});

test('letterCombinations', () => {
  const result = letterCombinations('23');
  assert.strictEqual(result.length, 9);
});

test('mazeSolve', () => {
  const maze = [[0, 0, 1, 0, 0], [1, 0, 1, 0, 1], [0, 0, 0, 0, 0], [1, 1, 1, 0, 1], [0, 0, 0, 0, 0]];
  const path = mazeSolve(maze, [0, 0], [4, 4]);
  assert.ok(path);
  assert.deepStrictEqual(path![0], [0, 0]);
  assert.deepStrictEqual(path![path!.length - 1], [4, 4]);
});
