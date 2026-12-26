import { test } from 'node:test';
import assert from 'node:assert';
import { UnionFind, accountsMerge } from './unionfind.ts';
test('basic',()=>{
  const uf=new UnionFind<string>();
  assert.ok(uf.union('A','B'));
  assert.ok(uf.union('B','C'));
  assert.ok(!uf.union('A','C'));
  assert.ok(uf.connected('A','C'));
  assert.ok(!uf.connected('A','D'));
});
test('components',()=>{
  const uf=new UnionFind(['A','B','C','D','E']);
  uf.union('A','B');uf.union('C','D');
  assert.strictEqual(uf.countComponents(),3);
  const comps=uf.getComponents();
  assert.deepStrictEqual(comps.map(c=>[...c].sort()).sort(),[['A','B'],['C','D'],['E']]);
});
test('componentSize',()=>{
  const uf=new UnionFind<string>();
  uf.union('A','B');uf.union('C','D');uf.union('A','C');
  assert.strictEqual(uf.componentSize('A'),4);
});
test('accountsMerge',()=>{
  const accounts=[
    ['John','john@example.com','john@work.com'],
    ['Mary','mary@example.com'],
    ['John','john@other.com','john@example.com'],
    ['John','john@work.com'],
  ];
  const result=accountsMerge(accounts);
  const johnGroups=result.filter(g=>g[0]==='John');
  assert.strictEqual(johnGroups.length,1);
  const mary=result.filter(g=>g[0]==='Mary');
  assert.strictEqual(mary.length,1);
});
