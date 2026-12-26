import { test } from 'node:test';
import assert from 'node:assert';
import { TreeNode,insert,search,del,successor,predecessor,kthSmallest,rangeSum } from './bst.ts';
function buildBst(vals:number[]):TreeNode|null{
  let root:TreeNode|null=null;
  for(const v of vals)root=insert(root,v);
  return root;
}
test('insertSearch',()=>{
  const t=buildBst([5,3,7,1,4,6,8]);
  assert.strictEqual(search(t,4)!.val,4);assert.strictEqual(search(t,9),null);
});
test('deleteLeaf',()=>{
  let t=buildBst([5,3,7]);t=del(t,3);assert.strictEqual(search(t,3),null);
});
test('deleteTwoChildren',()=>{
  let t=buildBst([5,3,7,1,4,6,8]);t=del(t,5);
  assert.strictEqual(search(t,5),null);
  const vals:number[]=[];
  function ino(n:TreeNode|null){if(!n)return;ino(n.left);vals.push(n.val);ino(n.right);}
  ino(t);assert.deepStrictEqual(vals,[1,3,4,6,7,8]);
});
test('succPred',()=>{
  const t=buildBst([5,3,7,1,4,6,8]);
  assert.strictEqual(successor(t,4)!.val,5);assert.strictEqual(predecessor(t,4)!.val,3);
  assert.strictEqual(successor(t,8),null);assert.strictEqual(predecessor(t,1),null);
});
test('kth',()=>{
  const t=buildBst([5,3,7,1,4,6,8]);
  assert.strictEqual(kthSmallest(t,1),1);assert.strictEqual(kthSmallest(t,4),5);assert.strictEqual(kthSmallest(t,7),8);
});
test('rangeSum',()=>{
  const t=buildBst([5,3,7,1,4,6,8]);
  assert.strictEqual(rangeSum(t,3,7),25);
});
