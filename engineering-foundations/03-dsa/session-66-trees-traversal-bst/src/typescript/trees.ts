import { deque } from './deque.ts';
export class TreeNode{
  val:number;left:TreeNode|null;right:TreeNode|null;
  constructor(v=0,l:TreeNode|null=null,r:TreeNode|null=null){this.val=v;this.left=l;this.right=r;}
}
export function build(values:(number|null)[]):TreeNode|null{
  if(!values.length||values[0]===null)return null;
  const root=new TreeNode(values[0] as number);
  const q=[root];let i=1;
  while(q.length&&i<values.length){
    const node=q.shift()!;
    if(i<values.length&&values[i]!==null){node.left=new TreeNode(values[i] as number);q.push(node.left);}
    i++;
    if(i<values.length&&values[i]!==null){node.right=new TreeNode(values[i] as number);q.push(node.right);}
    i++;
  }
  return root;
}
export function preorder(root:TreeNode|null):number[]{
  if(!root)return[];
  return[root.val,...preorder(root.left),...preorder(root.right)];
}
export function inorder(root:TreeNode|null):number[]{
  if(!root)return[];
  return[...inorder(root.left),root.val,...inorder(root.right)];
}
export function postorder(root:TreeNode|null):number[]{
  if(!root)return[];
  return[...postorder(root.left),...postorder(root.right),root.val];
}
export function levelOrder(root:TreeNode|null):number[][]{
  if(!root)return[];
  const result:number[][]=[];const q=[root];
  while(q.length){
    const level:number[]=[];
    const sz=q.length;
    for(let i=0;i<sz;i++){
      const node=q.shift()!;level.push(node.val);
      if(node.left)q.push(node.left);
      if(node.right)q.push(node.right);
    }
    result.push(level);
  }
  return result;
}
export function isValidBst(root:TreeNode|null,lo=-Infinity,hi=Infinity):boolean{
  if(!root)return true;
  if(!(lo<root.val&&root.val<hi))return false;
  return isValidBst(root.left,lo,root.val)&&isValidBst(root.right,root.val,hi);
}
export function buildFromPreIn(pre:number[],ino:number[]):TreeNode|null{
  if(!pre.length)return null;
  const rv=pre[0];const idx=ino.indexOf(rv);
  const root=new TreeNode(rv);
  root.left=buildFromPreIn(pre.slice(1,1+idx),ino.slice(0,idx));
  root.right=buildFromPreIn(pre.slice(1+idx),ino.slice(idx+1));
  return root;
}
export function maxDepth(root:TreeNode|null):number{
  if(!root)return 0;
  return 1+Math.max(maxDepth(root.left),maxDepth(root.right));
}
export function diameter(root:TreeNode|null):number{
  let best=0;
  function height(n:TreeNode|null):number{
    if(!n)return 0;
    const l=height(n.left),r=height(n.right);
    best=Math.max(best,l+r);
    return 1+Math.max(l,r);
  }
  height(root);return best;
}
export function lowestCommonAncestor(root:TreeNode|null,p:number,q:number):TreeNode|null{
  if(!root)return null;
  if(root.val===p||root.val===q)return root;
  const left=lowestCommonAncestor(root.left,p,q);
  const right=lowestCommonAncestor(root.right,p,q);
  if(left&&right)return root;
  return left||right;
}
