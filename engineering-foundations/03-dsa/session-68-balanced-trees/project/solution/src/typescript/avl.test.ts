import { test } from 'node:test';
import assert from 'node:assert';
import { AVLNode,insert,del,search,inorder,height,balance } from './avl.ts';
test('insertSorted',()=>{
  let root:AVLNode|null=null;
  for(let i=1;i<=10;i++)root=insert(root,i);
  assert.ok(height(root)<=5);
  assert.deepStrictEqual(inorder(root),[1,2,3,4,5,6,7,8,9,10]);
});
test('randomBalance',()=>{
  let root:AVLNode|null=null;
  const vals=Array.from({length:100},(_,i)=>(i*37+13)%1000);
  for(const v of vals)root=insert(root,v);
  assert.ok(Math.abs(balance(root))<=1);
  assert.ok(height(root)<=10);
  assert.deepStrictEqual([...inorder(root)].sort((a,b)=>a-b),[...new Set(vals)].sort((a,b)=>a-b));
});
test('delete',()=>{
  let root:AVLNode|null=null;
  for(const v of [5,3,7,1,4,6,8,2,9])root=insert(root,v);
  root=del(root,5);
  assert.strictEqual(search(root,5),null);
  assert.ok(Math.abs(balance(root))<=1);
  const vals=inorder(root);assert.deepStrictEqual(vals,[...vals].sort((a,b)=>a-b));
});
test('search',()=>{
  let root:AVLNode|null=null;
  for(const v of [5,3,7,1,4,6,8])root=insert(root,v);
  assert.strictEqual(search(root,4)!.val,4);assert.strictEqual(search(root,9),null);
});
