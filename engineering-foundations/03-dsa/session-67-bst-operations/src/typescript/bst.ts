export class TreeNode{
  val:number;left:TreeNode|null;right:TreeNode|null;
  constructor(v=0,l:TreeNode|null=null,r:TreeNode|null=null){this.val=v;this.left=l;this.right=r;}
}
export function insert(root:TreeNode|null,x:number):TreeNode{
  if(!root)return new TreeNode(x);
  if(x<root.val)root.left=insert(root.left,x);
  else if(x>root.val)root.right=insert(root.right,x);
  return root;
}
export function search(root:TreeNode|null,x:number):TreeNode|null{
  while(root){
    if(x===root.val)return root;
    root=x<root.val?root.left:root.right;
  }
  return null;
}
export function del(root:TreeNode|null,x:number):TreeNode|null{
  if(!root)return null;
  if(x<root.val)root.left=del(root.left,x);
  else if(x>root.val)root.right=del(root.right,x);
  else{
    if(!root.left)return root.right;
    if(!root.right)return root.left;
    let succ=root.right;
    while(succ.left)succ=succ.left;
    root.val=succ.val;
    root.right=del(root.right,succ.val);
  }
  return root;
}
export function successor(root:TreeNode|null,x:number):TreeNode|null{
  let succ:TreeNode|null=null;
  while(root){
    if(x<root.val){succ=root;root=root.left;}
    else if(x>root.val)root=root.right;
    else{
      if(root.right){
        root=root.right;
        while(root.left)root=root.left;
        return root;
      }
      return succ;
    }
  }
  return null;
}
export function predecessor(root:TreeNode|null,x:number):TreeNode|null{
  let pred:TreeNode|null=null;
  while(root){
    if(x>root.val){pred=root;root=root.right;}
    else if(x<root.val)root=root.left;
    else{
      if(root.left){
        root=root.left;
        while(root.right)root=root.right;
        return root;
      }
      return pred;
    }
  }
  return null;
}
export function kthSmallest(root:TreeNode|null,k:number):number|null{
  let count=0,result:number|null=null;
  function inorder(n:TreeNode|null){
    if(!n||result!==null)return;
    inorder(n.left);
    count++;
    if(count===k){result=n.val;return;}
    inorder(n.right);
  }
  inorder(root);
  return result;
}
export function rangeSum(root:TreeNode|null,low:number,high:number):number{
  if(!root)return 0;
  if(root.val<low)return rangeSum(root.right,low,high);
  if(root.val>high)return rangeSum(root.left,low,high);
  return root.val+rangeSum(root.left,low,high)+rangeSum(root.right,low,high);
}
