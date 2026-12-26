import { test } from 'node:test';
import assert from 'node:assert';
import { buildFromEdges } from './graphs.ts';
import { bfs,bfsLevels,bfsShortestPath,bfsDistances } from './bfs.ts';
test('bfsOrder',()=>{
  const g=buildFromEdges(6,[[0,1,1],[0,2,1],[1,3,1],[2,4,1],[3,5,1],[4,5,1]]);
  const order=bfs(g,0);
  assert.strictEqual(order[0],0);
  assert.deepStrictEqual([...order].sort((a,b)=>(a as number)-(b as number)),[0,1,2,3,4,5]);
});
test('levels',()=>{
  const g=buildFromEdges(4,[[0,1,1],[0,2,1],[1,3,1],[2,3,1]]);
  const levels=bfsLevels(g,0);
  assert.deepStrictEqual(levels[0],[0]);
  assert.deepStrictEqual([...levels[1]].sort(),[1,2]);
  assert.deepStrictEqual(levels[2],[3]);
});
test('shortestPath',()=>{
  const g=buildFromEdges(6,[[0,1,1],[0,2,1],[1,3,1],[2,4,1],[3,5,1],[4,5,1],[1,4,1]]);
  const path=bfsShortestPath(g,0,5);
  assert.ok(path);assert.strictEqual(path![0],0);assert.strictEqual(path![path!.length-1],5);
  assert.ok(path!.length<=4);
});
test('distances',()=>{
  const g=buildFromEdges(4,[[0,1,1],[1,2,1],[2,3,1]]);
  const d=bfsDistances(g,0);
  assert.deepStrictEqual(Object.fromEntries(d),{0:0,1:1,2:2,3:3});
});
