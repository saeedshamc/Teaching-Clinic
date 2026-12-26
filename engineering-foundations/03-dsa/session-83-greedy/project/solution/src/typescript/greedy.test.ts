import { test } from 'node:test';
import assert from 'node:assert';
import { activitySelection,jumpGame,jumpGameII,coinChangeGreedy,meetingRooms } from './greedy.ts';
test('activitySelection',()=>{
  const selected=activitySelection([1,3,0,5,8,5],[4,5,6,7,9,9]);
  assert.ok(selected.length>=3);
});
test('jumpGame',()=>{
  assert.ok(jumpGame([2,3,1,1,4]));
  assert.ok(!jumpGame([3,2,1,0,4]));
});
test('jumpGameII',()=>{
  assert.strictEqual(jumpGameII([2,3,1,1,4]),2);
});
test('coinGreedy',()=>{
  assert.strictEqual(coinChangeGreedy([1,5,10,25],41),4);
  assert.strictEqual(coinChangeGreedy([1,3,4],6),3); // greedy, not optimal
});
test('meetingRooms',()=>{
  assert.strictEqual(meetingRooms([[0,30],[5,10],[15,20]]),2);
  assert.strictEqual(meetingRooms([[7,10],[2,4],[15,20],[8,12]]),2);
});
