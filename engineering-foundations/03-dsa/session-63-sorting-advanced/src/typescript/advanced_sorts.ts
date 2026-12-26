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
export function countingSort(arr:number[]):number[]{
  if(!arr.length)return[];
  const k=Math.max(...arr)+1;const count=new Array(k).fill(0);
  for(const x of arr)count[x]++;
  for(let i=1;i<k;i++)count[i]+=count[i-1];
  const result=new Array(arr.length);
  for(let i=arr.length-1;i>=0;i--){count[arr[i]]--;result[count[arr[i]]]=arr[i];}
  return result;
}
function countingByDigit(a:number[],exp:number):number[]{
  const count=new Array(10).fill(0);
  for(const x of a)count[Math.floor(x/exp)%10]++;
  for(let i=1;i<10;i++)count[i]+=count[i-1];
  const result=new Array(a.length);
  for(let i=a.length-1;i>=0;i--){
    const d=Math.floor(a[i]/exp)%10;count[d]--;result[count[d]]=a[i];
  }
  return result;
}
export function radixSort(arr:number[]):number[]{
  if(!arr.length)return[];
  let a=[...arr];let maxVal=Math.max(...a);let exp=1;
  while(Math.floor(maxVal/exp)>0){a=countingByDigit(a,exp);exp*=10;}
  return a;
}
export function bucketSort(arr:number[]):number[]{
  const n=arr.length;if(!n)return[];
  const buckets:number[][]=Array.from({length:n},()=>[]);
  for(const x of arr){const idx=Math.floor(x*n);buckets[Math.min(idx,n-1)].push(x);}
  for(const b of buckets)b.sort((a,b)=>a-b);
  return buckets.flat();
}
export function isSorted(arr:number[]):boolean{
  return arr.every((v,i)=>i===0||arr[i-1]<=v);
}
