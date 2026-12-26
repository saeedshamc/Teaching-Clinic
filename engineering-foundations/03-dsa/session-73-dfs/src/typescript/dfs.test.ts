import { test } from 'node:test';
import assert from 'node:assert';
import { Graph,buildFromEdges } from './graphs.ts';
import { dfsRecursive,dfsIterative,dfsHasPath,dfsCycleDetect,dfsTopologicalSort } from './dfs.ts';
test('dfsRecursive',()=>{
  const g=buildFromEdges(6,[[0,1,1],[0,2,1],[1,3,1],[2,4,1],[3,5,1],[4,5,1]]);
  const order=dfsRecursive(g,0);
  assert.strictEqual(order[0],0);
  assert.deepStrictEqual([...order].sort((a,b)=>(a as number)-(b as number)),[0,1,2,3,4,5]);
});
test('dfsIterative',()=>{
  const g=buildFromEdges(6,[[0,1,1],[0,2,1],[1,3,1],[2,4,1],[3,5,1],[4,5,1]]);
  const order=dfsIterative(g,0);
  assert.strictEqual(order[0],0);
  assert.strictEqual(order.length,6);
});
test('hasPath',()=>{
  const g=buildFromEdges(4,[[0,1,1],[1,2,1],[2,3,1]]);
  assert.ok(dfsHasPath(g,0,3));
  const g2=buildFromEdges(4,[[0,1,1],[2,3,1]]);
  assert.ok(!dfsHasPath(g2,0,3));
});
test('cycleDetect',()=>{
  const g=new Graph();g.addEdge('A','B');g.addEdge('B','C');g.addEdge('C','A');
  assert.ok(dfsCycleDetect(g));
  const g2=new Graph();g2.addEdge('A','B');g2.addEdge('B','C');
  assert.ok(!dfsCycleDetect(g2));
});
test('topologicalSort',()=>{
  const g=new Graph();
  g.addEdge('A','B');g.addEdge('B','C');g.addEdge('A','D');g.addEdge('D','C');
  const topo=dfsTopologicalSort(g);
  const idx=(x:string|number)=>topo.indexOf(x);
  assert.ok(idx('A')<idx('B')&&idx('B')<idx('C'));
  assert.ok(idx('A')<idx('D')&&idx('D')<idx('C'));
});
