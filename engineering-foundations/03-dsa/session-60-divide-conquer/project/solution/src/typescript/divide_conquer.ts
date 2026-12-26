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
function partition(arr:number[],lo:number,hi:number):number{
  const pivot=arr[hi];let i=lo;
  for(let j=lo;j<hi;j++){
    if(arr[j]<=pivot){[arr[i],arr[j]]=[arr[j],arr[i]];i++;}
  }
  [arr[i],arr[hi]]=[arr[hi],arr[i]];return i;
}
export function quickSort(arr:number[],lo=0,hi=arr.length-1):number[]{
  if(lo<hi){
    const p=partition(arr,lo,hi);
    quickSort(arr,lo,p-1);quickSort(arr,p+1,hi);
  }
  return arr;
}
export function powerDivide(base:number,exp:number):number{
  if(exp===0)return 1;
  if(exp<0)return 1/powerDivide(base,-exp);
  const h=powerDivide(base,Math.floor(exp/2));
  return exp%2===0?h*h:h*h*base;
}
export function countInversions(arr:number[]):number{
  function sc(a:number[]):[number[],number]{
    if(a.length<=1)return [a,0];
    const mid=Math.floor(a.length/2);
    const [l,lc]=sc(a.slice(0,mid));const [r,rc]=sc(a.slice(mid));
    const merged:number[]=[];let i=0,j=0,inv=lc+rc;
    while(i<l.length&&j<r.length){
      if(l[i]<=r[j])merged.push(l[i++]);
      else{merged.push(r[j++]);inv+=l.length-i;}
    }
    return [[...merged,...l.slice(i),...r.slice(j)],inv];
  }
  return sc(arr)[1];
}
export function masterTheorem(a:number,b:number,d:number):string{
  const lba=Math.log(a)/Math.log(b);
  if(d>lba+1e-9)return `O(n^${d})`;
  if(Math.abs(d-lba)<=1e-9)return `O(n^${d} log n)`;
  return `O(n^${lba})`;
}
