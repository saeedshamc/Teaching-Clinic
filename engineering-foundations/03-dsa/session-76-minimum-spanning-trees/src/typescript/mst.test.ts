import { test } from 'node:test';
import assert from 'node:assert';
import { Graph } from './graphs.ts';
import { kruskal, prim } from './mst.ts';
function makeGraph(): Graph {
  const g = new Graph();
  g.addUndirected('A','B',4);g.addUndirected('B','C',8);
  g.addUndirected('C','D',7);g.addUndirected('D','A',9);
  g.addUndirected('A','C',11);g.addUndirected('B','D',17);
  return g;
}
test('kruskal',()=>{
  const{edges,totalWeight}=kruskal(makeGraph());
  assert.strictEqual(edges.length,3);
  assert.strictEqual(totalWeight,19);
});
test('prim',()=>{
  const{edges,totalWeight}=prim(makeGraph(),'A');
  assert.strictEqual(edges.length,3);
  assert.strictEqual(totalWeight,19);
});
test('disconnected',()=>{
  const g=new Graph();
  g.addUndirected('A','B',1);g.addUndirected('C','D',2);
  const{edges}=kruskal(g);
  assert.strictEqual(edges.length,2);
});
