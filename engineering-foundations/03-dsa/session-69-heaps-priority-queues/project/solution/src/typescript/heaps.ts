export class MinHeap{
  h:number[]=[];
  push(x:number){this.h.push(x);this.siftUp(this.h.length-1);}
  pop():number|null{
    if(!this.h.length)return null;
    const top=this.h[0],last=this.h.pop()!;
    if(this.h.length){this.h[0]=last;this.siftDown(0);}
    return top;
  }
  peek():number|null{return this.h.length?this.h[0]:null;}
  get size(){return this.h.length;}
  private siftUp(i:number){
    while(i>0){
      const p=Math.floor((i-1)/2);
      if(this.h[p]<=this.h[i])break;
      [this.h[p],this.h[i]]=[this.h[i],this.h[p]];i=p;
    }
  }
  private siftDown(i:number){
    const n=this.h.length;
    for(;;){
      const l=2*i+1,r=2*i+2;let m=i;
      if(l<n&&this.h[l]<this.h[m])m=l;
      if(r<n&&this.h[r]<this.h[m])m=r;
      if(m===i)break;
      [this.h[m],this.h[i]]=[this.h[i],this.h[m]];i=m;
    }
  }
}
export class MaxHeap{
  private h=new MinHeap();
  push(x:number){this.h.push(-x);}
  pop():number|null{const v=this.h.pop();return v===null?null:-v;}
  peek():number|null{const v=this.h.peek();return v===null?null:-v;}
  get size(){return this.h.size;}
}
function heapify(a:number[],n:number,i:number):void{
  let largest=i;const l=2*i+1,r=2*i+2;
  if(l<n&&a[l]>a[largest])largest=l;
  if(r<n&&a[r]>a[largest])largest=r;
  if(largest!==i){[a[i],a[largest]]=[a[largest],a[i]];heapify(a,n,largest);}
}
export function heapSort(arr:number[]):number[]{
  const a=[...arr];const n=a.length;
  for(let i=Math.floor(n/2)-1;i>=0;i--)heapify(a,n,i);
  for(let end=n-1;end>0;end--){[a[0],a[end]]=[a[end],a[0]];heapify(a,end,0);}
  return a;
}
export function topKLargest(nums:number[],k:number):number[]{
  return [...nums].sort((a,b)=>b-a).slice(0,k);
}
interface HeapItem{val:number;i:number;j:number}
function pushH(h:HeapItem[],it:HeapItem):void{
  h.push(it);let i=h.length-1;
  while(i>0){
    const p=Math.floor((i-1)/2);
    if(h[p].val<=h[i].val)break;
    [h[p],h[i]]=[h[i],h[p]];i=p;
  }
}
function popH(h:HeapItem[]):HeapItem|null{
  if(!h.length)return null;
  const top=h[0],last=h.pop()!;
  if(h.length){
    h[0]=last;let i=0;
    for(;;){
      const l=2*i+1,r=2*i+2;let m=i;
      if(l<h.length&&h[l].val<h[m].val)m=l;
      if(r<h.length&&h[r].val<h[m].val)m=r;
      if(m===i)break;
      [h[m],h[i]]=[h[i],h[m]];i=m;
    }
  }
  return top;
}
export function mergeKSorted(lists:number[][]):number[]{
  const h:HeapItem[]=[];
  lists.forEach((lst,i)=>{if(lst.length)pushH(h,{val:lst[0],i,j:0});});
  const result:number[]=[];
  while(h.length){
    const it=popH(h)!;
    result.push(it.val);
    if(it.j+1<lists[it.i].length)pushH(h,{val:lists[it.i][it.j+1],i:it.i,j:it.j+1});
  }
  return result;
}
export function kthLargest(nums:number[],k:number):number|null{
  if(k>nums.length)return null;
  return [...nums].sort((a,b)=>b-a)[k-1];
}
export function medianStream(){
  const lo=new MaxHeap(),hi=new MinHeap();
  function add(x:number):void{
    lo.push(x);
    hi.push(lo.pop()!);
    if(hi.size>lo.size)lo.push(hi.pop()!);
  }
  function median():number|null{
    if(lo.size===0)return null;
    if(lo.size>hi.size)return lo.peek()!;
    return (lo.peek()!+hi.peek()!)/2;
  }
  return {add,median};
}
