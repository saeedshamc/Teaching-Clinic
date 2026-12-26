import { test } from 'node:test';
import assert from 'node:assert';
import { Queue, maxSlidingWindow, CircularBuffer, kthLargest, bfsLevels } from './queues.ts';
test('queue',()=>{const q=new Queue<number>();q.enqueue(1);q.enqueue(2);assert.strictEqual(q.dequeue(),1);assert.strictEqual(q.peek(),2);});
test('sliding',()=>assert.deepStrictEqual(maxSlidingWindow([1,3,-1,-3,5,3,6,7],3),[3,3,5,5,6,7]));
test('circular',()=>{const cb=new CircularBuffer<number>(3);cb.push(1);cb.push(2);cb.push(3);assert.ok(cb.isFull());assert.strictEqual(cb.pop(),1);assert.ok(cb.push(4));assert.strictEqual(cb.pop(),2);});
test('kth',()=>assert.strictEqual(kthLargest([3,2,1,5,6,4],2),5));
test('bfs',()=>assert.deepStrictEqual(bfsLevels({0:[1,2],1:[0,3],2:[0,3],3:[1,2]},0),[[0],[1,2],[3]]));
