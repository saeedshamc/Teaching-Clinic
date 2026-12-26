export function lowerBound(arr:number[],x:number):number{
  let lo=0,hi=arr.length;
  while(lo<hi){const mid=Math.floor((lo+hi)/2);if(arr[mid]<x)lo=mid+1;else hi=mid;}
  return lo;
}
export function upperBound(arr:number[],x:number):number{
  let lo=0,hi=arr.length;
  while(lo<hi){const mid=Math.floor((lo+hi)/2);if(arr[mid]<=x)lo=mid+1;else hi=mid;}
  return lo;
}
export function searchInsert(arr:number[],x:number):number{return lowerBound(arr,x);}
export function searchWithDuplicates(arr:number[],x:number):number{
  let lo=0,hi=arr.length-1;
  while(lo<=hi){
    const mid=Math.floor((lo+hi)/2);
    if(arr[mid]<x)lo=mid+1;
    else if(arr[mid]>x)hi=mid-1;
    else{if(mid===0||arr[mid-1]!==x)return mid;hi=mid-1;}
  }
  return -1;
}
export function minEatingSpeed(piles:number[],h:number):number{
  let lo=1,hi=Math.max(...piles);
  while(lo<hi){
    const mid=Math.floor((lo+hi)/2);
    const hours=piles.reduce((s,p)=>s+Math.ceil(p/mid),0);
    if(hours<=h)hi=mid;else lo=mid+1;
  }
  return lo;
}
export function splitArrayLargestSum(nums:number[],m:number):number{
  const canSplit=(cap:number)=>{
    let pieces=1,cur=0;
    for(const x of nums){if(cur+x>cap){pieces++;cur=x;}else cur+=x;}
    return pieces<=m;
  };
  let lo=Math.max(...nums),hi=nums.reduce((a,b)=>a+b,0);
  while(lo<hi){
    const mid=Math.floor((lo+hi)/2);
    if(canSplit(mid))hi=mid;else lo=mid+1;
  }
  return lo;
}
export function aggressiveCows(positions:number[],k:number):number{
  const pos=[...positions].sort((a,b)=>a-b);
  const canPlace=(dist:number)=>{
    let count=1,last=pos[0];
    for(let i=1;i<pos.length;i++){
      if(pos[i]-last>=dist){count++;last=pos[i];}
    }
    return count>=k;
  };
  let lo=1,hi=pos[pos.length-1]-pos[0];
  while(lo<hi){
    const mid=Math.floor((lo+hi)/2);
    if(canPlace(mid))lo=mid+1;else hi=mid;
  }
  return lo-1;
}
export function medianSortedArrays(a:number[],b:number[]):number{
  if(a.length>b.length)[a,b]=[b,a];
  const m=a.length,n=b.length;
  let lo=0,hi=m;
  while(lo<=hi){
    const i=Math.floor((lo+hi)/2),j=Math.floor((m+n+1)/2)-i;
    const al=i>0?a[i-1]:-Infinity,ar=i<m?a[i]:Infinity;
    const bl=j>0?b[j-1]:-Infinity,br=j<n?b[j]:Infinity;
    if(al<=br&&bl<=ar){
      if((m+n)%2===1)return Math.max(al,bl);
      return (Math.max(al,bl)+Math.min(ar,br))/2;
    }
    if(al>br)hi=i-1;else lo=i+1;
  }
  return 0;
}
