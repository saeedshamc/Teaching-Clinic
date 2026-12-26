function mergeL(l:number[],r:number[]):number[]{
  const out:number[]=[];let i=0,j=0;
  while(i<l.length&&j<r.length){if(l[i]<=r[j])out.push(l[i++]);else out.push(r[j++]);}
  return [...out,...l.slice(i),...r.slice(j)];
}
export function mergeSort(arr:number[]):number[]{
  if(arr.length<=1)return arr;
  const mid=Math.floor(arr.length/2);
  return mergeL(mergeSort(arr.slice(0,mid)),mergeSort(arr.slice(mid)));
}
export function mergeSortBottomUp(arr:number[]):number[]{
  const a=[...arr];let width=1;
  while(width<a.length){
    for(let i=0;i<a.length;i+=2*width)
      a.splice(i,Math.min(2*width,a.length-i),...mergeL(a.slice(i,i+width),a.slice(i+width,i+2*width)));
    width*=2;
  }
  return a;
}
export class LNode{val:number;next:LNode|null;
  constructor(v=0,n:LNode|null=null){this.val=v;this.next=n;}}
function llMerge(l1:LNode|null,l2:LNode|null):LNode|null{
  const d=new LNode(0);let cur:LNode|null=d;
  while(l1&&l2){if(l1.val<=l2.val){cur.next=l1;l1=l1.next;}else{cur.next=l2;l2=l2.next;}cur=cur.next;}
  cur.next=l1||l2;return d.next;
}
export function llSort(head:LNode|null):LNode|null{
  if(!head||!head.next)return head;
  let slow:LNode=head,fast:LNode|null=head.next;
  while(fast&&fast.next){slow=slow.next!;fast=fast.next.next;}
  const right=slow.next;slow.next=null;
  return llMerge(llSort(head),llSort(right));
}
export function llBuild(arr:number[]):LNode|null{
  const d=new LNode(0);let c:LNode|null=d;
  for(const x of arr){c.next=new LNode(x);c=c.next;}
  return d.next;
}
export function llToList(h:LNode|null):number[]{
  const out:number[]=[];while(h){out.push(h.val);h=h.next;}return out;
}
function partitionHoare(arr:number[],lo:number,hi:number):number{
  const pivot=arr[Math.floor((lo+hi)/2)];let i=lo-1,j=hi+1;
  for(;;){
    i++;while(arr[i]<pivot)i++;
    j--;while(arr[j]>pivot)j--;
    if(i>=j)return j;
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
}
export function quickSortHoare(arr:number[],lo=0,hi=arr.length-1):number[]{
  if(lo<hi){
    const p=partitionHoare(arr,lo,hi);
    quickSortHoare(arr,lo,p);quickSortHoare(arr,p+1,hi);
  }
  return arr;
}
export function quickSortRandom(arr:number[]):number[]{
  const a=[...arr];
  const qs=(lo:number,hi:number)=>{
    if(lo>=hi)return;
    const p=lo+Math.floor(Math.random()*(hi-lo+1));
    [a[p],a[hi]]=[a[hi],a[p]];
    const pi=partitionHoare(a,lo,hi);
    qs(lo,pi);qs(pi+1,hi);
  };
  qs(0,a.length-1);return a;
}
export function isSorted(arr:number[]):boolean{
  return arr.every((v,i)=>i===0||arr[i-1]<=v);
}
