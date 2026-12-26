export function linearSearch(arr:number[],x:number):number{
  for(let i=0;i<arr.length;i++)if(arr[i]===x)return i;
  return -1;
}
export function binarySearch(arr:number[],x:number):number{
  let lo=0,hi=arr.length-1;
  while(lo<=hi){
    const mid=Math.floor((lo+hi)/2);
    if(arr[mid]===x)return mid;
    if(arr[mid]<x)lo=mid+1;else hi=mid-1;
  }
  return -1;
}
export function firstOccurrence(arr:number[],x:number):number{
  let lo=0,hi=arr.length-1,ans=-1;
  while(lo<=hi){
    const mid=Math.floor((lo+hi)/2);
    if(arr[mid]===x){ans=mid;hi=mid-1;}
    else if(arr[mid]<x)lo=mid+1;else hi=mid-1;
  }
  return ans;
}
export function lastOccurrence(arr:number[],x:number):number{
  let lo=0,hi=arr.length-1,ans=-1;
  while(lo<=hi){
    const mid=Math.floor((lo+hi)/2);
    if(arr[mid]===x){ans=mid;lo=mid+1;}
    else if(arr[mid]<x)lo=mid+1;else hi=mid-1;
  }
  return ans;
}
export function searchRotated(arr:number[],x:number):number{
  let lo=0,hi=arr.length-1;
  while(lo<=hi){
    const mid=Math.floor((lo+hi)/2);
    if(arr[mid]===x)return mid;
    if(arr[lo]<=arr[mid]){
      if(arr[lo]<=x&&x<arr[mid])hi=mid-1;else lo=mid+1;
    }else{
      if(arr[mid]<x&&x<=arr[hi])lo=mid+1;else hi=mid-1;
    }
  }
  return -1;
}
export function search2d(matrix:number[][],x:number):boolean{
  if(!matrix.length||!matrix[0].length)return false;
  let r=0,c=matrix[0].length-1;
  while(r<matrix.length&&c>=0){
    if(matrix[r][c]===x)return true;
    if(matrix[r][c]<x)r++;else c--;
  }
  return false;
}
function daysNeeded(weights:number[],cap:number):number{
  let days=1,cur=0;
  for(const w of weights){if(cur+w>cap){days++;cur=w;}else cur+=w;}
  return days;
}
export function shipWithinDays(weights:number[],days:number):number{
  let lo=Math.max(...weights),hi=weights.reduce((a,b)=>a+b,0);
  while(lo<hi){
    const mid=Math.floor((lo+hi)/2);
    if(daysNeeded(weights,mid)<=days)hi=mid;else lo=mid+1;
  }
  return lo;
}
