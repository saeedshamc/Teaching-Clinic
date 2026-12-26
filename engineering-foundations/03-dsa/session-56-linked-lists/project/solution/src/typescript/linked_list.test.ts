import { test } from 'node:test';
import assert from 'node:assert';
import { build, toList, reverse, hasCycle, detectCycle, mergeTwoSorted, middleNode, removeNthFromEnd, addTwoNumbers } from './linked_list.ts';
test('reverse',()=>assert.deepStrictEqual(toList(reverse(build([1,2,3]))),[3,2,1]));
test('cycle',()=>{
  const h=build([1,2,3])!; h.next!.next!.next=h.next!;
  assert.ok(hasCycle(h)); assert.strictEqual(detectCycle(h)!.val,2);
});
test('noCycle',()=>assert.ok(!hasCycle(build([1,2,3]))));
test('merge',()=>assert.deepStrictEqual(toList(mergeTwoSorted(build([1,2,4]),build([1,3,4]))),[1,1,2,3,4,4]));
test('middle',()=>assert.strictEqual(middleNode(build([1,2,3,4,5]))!.val,3));
test('removeNth',()=>assert.deepStrictEqual(toList(removeNthFromEnd(build([1,2,3,4,5]),2)),[1,2,3,5]));
test('add',()=>assert.deepStrictEqual(toList(addTwoNumbers(build([2,4,3]),build([5,6,4]))),[7,0,8]));
