import { test } from 'node:test';
import assert from 'node:assert';
import { Graph,buildFromEdges,hasPath,connectedComponents } from './graphs.ts';
test('basic',()=>{
  const g=new Graph();g.addEdge('A','B');g.addEdge('B','C');
  assert.strictEqual(g.degree('A'),1);
  assert.deepStrictEqual([...g.vertices()].sort(),['A','B','C']);
});
test('undirected',()=>{const g=new Graph();g.addUndirected('X','Y');assert.strictEqual(g.degree('X'),1);assert.strictEqual(g.degree('Y'),1);});
test('buildFromEdges',()=>{const g=buildFromEdges(4,[[0,1,5],[1,2,3],[2,3,1]]);assert.strictEqual(g.degree(1),2);});
test('hasPath',()=>{
  const g=buildFromEdges(4,[[0,1,1],[1,2,1],[2,3,1]]);
  assert.ok(hasPath(g,0,3));
  const g2=buildFromEdges(4,[[0,1,1],[2,3,1]]);
  assert.ok(!hasPath(g2,0,3));
});
test('components',()=>{
  const g=new Graph();g.addUndirected('a','b');g.addUndirected('c','d');
  const comps=connectedComponents(g);
  assert.strictEqual(comps.length,2);
});
