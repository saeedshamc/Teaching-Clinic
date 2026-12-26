import { test } from 'node:test';
import assert from 'node:assert';
import { linearSearch,binarySearch,firstOccurrence,lastOccurrence,searchRotated,search2d,shipWithinDays } from './searching.ts';
test('linear',()=>assert.strictEqual(linearSearch([4,2,7,1],7),2));
test('binary',()=>{assert.strictEqual(binarySearch([1,3,5,7,9],7),3);assert.strictEqual(binarySearch([1,3],4),-1);});
test('firstLast',()=>{const a=[1,2,2,2,3,4,4,4,5];assert.strictEqual(firstOccurrence(a,4),5);assert.strictEqual(lastOccurrence(a,4),7);});
test('rotated',()=>{assert.strictEqual(searchRotated([4,5,6,7,0,1,2],0),4);assert.strictEqual(searchRotated([4,5,6,7,0,1,2],3),-1);});
test('2d',()=>assert.ok(search2d([[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]],5)));
test('ship',()=>assert.strictEqual(shipWithinDays([1,2,3,4,5,6,7,8,9,10],5),15));
