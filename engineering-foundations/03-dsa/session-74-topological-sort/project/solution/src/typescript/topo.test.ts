import { test } from 'node:test';
import assert from 'node:assert';
import { Graph } from './graphs.ts';
import { topoSortKahn,topoSortDfs,courseSchedule } from './topo.ts';
test('kahnBasic',()=>{
  const g=new Graph();
  g.addEdge('A','B');g.addEdge('B','C');g.addEdge('A','D');g.addEdge('D','C');
  const order=topoSortKahn(g)!;
  const idx=(x:string|number)=>order.indexOf(x);
  assert.ok(idx('A')<idx('B')&&idx('B')<idx('C'));
  assert.ok(idx('A')<idx('D')&&idx('D')<idx('C'));
});
test('kahnCycle',()=>{
  const g=new Graph();
  g.addEdge('A','B');g.addEdge('B','C');g.addEdge('C','A');
  assert.strictEqual(topoSortKahn(g),null);
});
test('dfsTopo',()=>{
  const g=new Graph();
  g.addEdge('A','B');g.addEdge('B','C');g.addEdge('A','D');g.addEdge('D','C');
  const order=topoSortDfs(g);
  const idx=(x:string|number)=>order.indexOf(x);
  assert.ok(idx('A')<idx('B')&&idx('B')<idx('C'));
});
test('courseSchedule',()=>{
  assert.ok(courseSchedule(4,[[1,0],[2,1],[3,2]]));
  assert.ok(!courseSchedule(2,[[1,0],[0,1]]));
});
