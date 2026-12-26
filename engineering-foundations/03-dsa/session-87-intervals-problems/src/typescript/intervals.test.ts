import { test } from 'node:test';
import assert from 'node:assert';
import { mergeIntervals, insertInterval, minMeetingRooms, nonOverlappingIntervals, intervalIntersection, canAttendMeetings } from './intervals.ts';

test('mergeIntervals', () => {
  assert.deepStrictEqual(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]]);
  assert.deepStrictEqual(mergeIntervals([[1, 4], [4, 5]]), [[1, 5]]);
});

test('insertInterval', () => {
  assert.deepStrictEqual(insertInterval([[1, 3], [6, 9]], [2, 5]), [[1, 5], [6, 9]]);
});

test('minMeetingRooms', () => {
  assert.strictEqual(minMeetingRooms([[0, 30], [5, 10], [15, 20]]), 2);
  assert.strictEqual(minMeetingRooms([[1, 5], [2, 6], [3, 7], [4, 8]]), 4);
});

test('nonOverlapping', () => {
  assert.strictEqual(nonOverlappingIntervals([[1, 2], [2, 3], [3, 4], [1, 3]]), 1);
  assert.strictEqual(nonOverlappingIntervals([[1, 10], [2, 3], [4, 5], [6, 7]]), 1);
});

test('intersection', () => {
  assert.deepStrictEqual(intervalIntersection([[1, 3], [5, 9], [10, 12]], [[2, 4], [6, 8], [12, 15]]), [[2, 3], [6, 8], [12, 12]]);
});

test('canAttend', () => {
  assert.ok(canAttendMeetings([[0, 5], [5, 10], [15, 20]]));
  assert.ok(!canAttendMeetings([[0, 5], [3, 8]]));
});
