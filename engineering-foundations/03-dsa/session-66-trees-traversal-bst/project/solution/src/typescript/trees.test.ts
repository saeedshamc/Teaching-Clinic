import { test } from 'node:test';
import assert from 'node:assert';
import { TreeNode,build,preorder,inorder,postorder,levelOrder,isValidBst,buildFromPreIn,maxDepth,diameter,lowestCommonAncestor } from './trees.ts';
test('traversals',()=>{
  const t=build([4,2,6,1,3,5,7]);
  assert.deepStrictEqual(preorder(t),[4,2,1,3,6,5,7]);
  assert.deepStrictEqual(inorder(t),[1,2,3,4,5,6,7]);
  assert.deepStrictEqual(postorder(t),[1,3,2,5,7,6,4]);
});
test('levelOrder',()=>assert.deepStrictEqual(levelOrder(build([3,9,20,null,null,15,7])),[[3],[9,20],[15,7]]));
test('bstValid',()=>{assert.ok(isValidBst(build([5,1,6])));assert.ok(!isValidBst(build([5,1,4])));});
test('buildPreIn',()=>{const t=buildFromPreIn([3,9,20,15,7],[9,3,15,20,7]);assert.deepStrictEqual(preorder(t),[3,9,20,15,7]);});
test('depthDiameter',()=>{const t=build([1,2,3,4,null,null,5]);assert.strictEqual(maxDepth(t),3);assert.strictEqual(diameter(t),4);});
test('lca',()=>{const t=build([3,5,1,6,2,0,8,null,null,7,4]);assert.strictEqual(lowestCommonAncestor(t,5,1)!.val,3);assert.strictEqual(lowestCommonAncestor(t,5,4)!.val,5);});
