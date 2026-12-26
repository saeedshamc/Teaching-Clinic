import { test } from 'node:test';
import assert from 'node:assert';
import { MinHeap,MaxHeap,heapSort,topKLargest,mergeKSorted,kthLargest,medianStream } from './heaps.ts';
test('minHeap',()=>{
  const h=new MinHeap();
  for(const x of [5,3,8,1,9,2])h.push(x);
  const out:number[]=[];
  let v:number|null;while((v=h.pop())!==null)out.push(v);
  assert.deepStrictEqual(out,[1,2,3,5,8,9]);
});
test('maxHeap',()=>{const h=new MaxHeap();h.push(1);h.push(5);h.push(3);assert.strictEqual(h.pop(),5);assert.strictEqual(h.peek(),3);});
test('heapSort',()=>assert.deepStrictEqual(heapSort([4,10,3,5,1]),[1,3,4,5,10]));
test('topK',()=>assert.deepStrictEqual(topKLargest([3,2,1,5,6,4],2),[6,5]));
test('mergeK',()=>assert.deepStrictEqual(mergeKSorted([[1,4,7],[2,5,8],[3,6,9]]),[1,2,3,4,5,6,7,8,9]));
test('kth',()=>assert.strictEqual(kthLargest([3,2,1,5,6,4],2),5));
test('medianStream',()=>{
  const {add,median}=medianStream();
  for(const x of [5,15,1,3])add(x);
  assert.strictEqual(median(),4);
});
