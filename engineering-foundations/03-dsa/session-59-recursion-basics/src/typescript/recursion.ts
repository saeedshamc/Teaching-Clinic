export function factorial(n:number):number{if(n<=1)return 1;return n*factorial(n-1);}
export function fibNaive(n:number):number{if(n<=1)return n;return fibNaive(n-1)+fibNaive(n-2);}
const memo=new Map<number,number>();
export function fibMemo(n:number):number{
  if(n<=1)return n;
  if(memo.has(n))return memo.get(n)!;
  const v=fibMemo(n-1)+fibMemo(n-2);memo.set(n,v);return v;
}
export function power(base:number,exp:number):number{
  if(exp===0)return 1;
  if(exp<0)return 1/power(base,-exp);
  const h=power(base,Math.floor(exp/2));
  return exp%2===0?h*h:h*h*base;
}
export function sumDigits(n:number):number{if(n<10)return n;return n%10+sumDigits(Math.floor(n/10));}
export function isPalindromeRec(s:string):boolean{
  if(s.length<=1)return true;
  if(s[0]!==s[s.length-1])return false;
  return isPalindromeRec(s.slice(1,-1));
}
export function binarySearchRec(arr:number[],x:number,lo=0,hi=arr.length-1):number{
  if(lo>hi)return -1;
  const mid=Math.floor((lo+hi)/2);
  if(arr[mid]===x)return mid;
  return arr[mid]<x?binarySearchRec(arr,x,mid+1,hi):binarySearchRec(arr,x,lo,mid-1);
}
export class TreeNode{val:number;left:TreeNode|null;right:TreeNode|null;
  constructor(val=0,left:TreeNode|null=null,right:TreeNode|null=null){this.val=val;this.left=left;this.right=right;}}
export function treeHeight(root:TreeNode|null):number{
  if(!root)return 0;
  return 1+Math.max(treeHeight(root.left),treeHeight(root.right));
}
function mergeL(l:number[],r:number[]):number[]{
  const out:number[]=[];let i=0,j=0;
  while(i<l.length&&j<r.length){if(l[i]<=r[j])out.push(l[i++]);else out.push(r[j++]);}
  return [...out,...l.slice(i),...r.slice(j)];
}
export function mergeSortRec(arr:number[]):number[]{
  if(arr.length<=1)return arr;
  const mid=Math.floor(arr.length/2);
  return mergeL(mergeSortRec(arr.slice(0,mid)),mergeSortRec(arr.slice(mid)));
}
