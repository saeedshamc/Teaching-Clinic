export class AVLNode{
  val:number;left:AVLNode|null;right:AVLNode|null;height:number;
  constructor(v=0){this.val=v;this.left=null;this.right=null;this.height=1;}
}
function h(n:AVLNode|null):number{return n?n.height:0;}
function update(n:AVLNode){n.height=1+Math.max(h(n.left),h(n.right));}
function bal(n:AVLNode|null):number{return n?h(n.left)-h(n.right):0;}
function rotRight(y:AVLNode):AVLNode{
  const x=y.left!,T=x.right;x.right=y;y.left=T;update(y);update(x);return x;
}
function rotLeft(x:AVLNode):AVLNode{
  const y=x.right!,T=y.left;y.left=x;x.right=T;update(x);update(y);return y;
}
function rebalance(n:AVLNode):AVLNode{
  update(n);const bf=bal(n);
  if(bf>1){
    if(bal(n.left)<0)n.left=rotLeft(n.left!);
    return rotRight(n);
  }
  if(bf<-1){
    if(bal(n.right)>0)n.right=rotRight(n.right!);
    return rotLeft(n);
  }
  return n;
}
export function insert(root:AVLNode|null,x:number):AVLNode{
  if(!root)return new AVLNode(x);
  if(x<root.val)root.left=insert(root.left,x);
  else root.right=insert(root.right,x);
  return rebalance(root);
}
export function del(root:AVLNode|null,x:number):AVLNode|null{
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
  return rebalance(root);
}
export function search(root:AVLNode|null,x:number):AVLNode|null{
  while(root){
    if(x===root.val)return root;
    root=x<root.val?root.left:root.right;
  }
  return null;
}
export function inorder(root:AVLNode|null):number[]{
  if(!root)return[];
  return[...inorder(root.left),root.val,...inorder(root.right)];
}
export function height(n:AVLNode|null):number{return h(n);}
export function balance(n:AVLNode|null):number{return bal(n);}
