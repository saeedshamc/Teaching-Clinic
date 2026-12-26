export function mergeIntervals(intervals:[number,number][]):[number,number][]{
  if(!intervals.length)return[];
  const sorted=[...intervals].sort((a,b)=>a[0]-b[0]);
  const merged:[number,number][]=[sorted[0].slice() as [number,number]];
  for(let i=1;i<sorted.length;i++){
    const[s,e]=sorted[i];
    if(s<=merged[merged.length-1][1]){
      merged[merged.length-1][1]=Math.max(merged[merged.length-1][1],e);
    }else{
      merged.push([s,e]);
    }
  }
  return merged;
}
export function insertInterval(intervals:[number,number][],newInterval:[number,number]):[number,number][]{
  return mergeIntervals([...intervals,newInterval]);
}
export function eraseOverlapIntervals(intervals:[number,number][]):[number,number][]{
  if(!intervals.length)return[];
  const sorted=[...intervals].sort((a,b)=>a[0]-b[0]);
  const result:[number,number][]=[];
  let[curS,curE]=sorted[0];
  for(let i=1;i<sorted.length;i++){
    const[s,e]=sorted[i];
    if(s>curE){
      result.push([curS,curE]);
      curS=s;curE=e;
    }else{
      curE=Math.max(curE,e);
    }
  }
  result.push([curS,curE]);
  return result;
}
export function minMeetingRooms(intervals:[number,number][]):number{
  if(!intervals.length)return 0;
  const sorted=[...intervals].sort((a,b)=>a[0]-b[0]);
  const heap:number[]=[];
  function push(x:number){heap.push(x);let i=heap.length-1;while(i>0){const p=Math.floor((i-1)/2);if(heap[p]<=heap[i])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p;}}
  function pop():number{const top=heap[0],last=heap.pop()!;if(heap.length){heap[0]=last;let i=0;for(;;){const l=2*i+1,r=2*i+2;let m=i;if(l<heap.length&&heap[l]<heap[m])m=l;if(r<heap.length&&heap[r]<heap[m])m=r;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m;}}return top;}
  let rooms=0;
  for(const[s,e]of sorted){
    if(heap.length&&heap[0]<=s)pop();
    else rooms++;
    push(e);
  }
  return rooms;
}
export function nonOverlappingIntervals(intervals:[number,number][]):number{
  if(!intervals.length)return 0;
  const sorted=[...intervals].sort((a,b)=>a[1]-b[1]);
  let count=0,lastEnd=-Infinity;
  for(const[s,e]of sorted){
    if(s>=lastEnd)lastEnd=e;
    else count++;
  }
  return count;
}
export function intervalIntersection(a:[number,number][],b:[number,number][]):[number,number][]{
  const result:[number,number][]=[];
  let i=0,j=0;
  while(i<a.length&&j<b.length){
    const start=Math.max(a[i][0],b[j][0]);
    const end=Math.min(a[i][1],b[j][1]);
    if(start<=end)result.push([start,end]);
    if(a[i][1]<b[j][1])i++;else j++;
  }
  return result;
}
export function canAttendMeetings(intervals:[number,number][]):boolean{
  const sorted=[...intervals].sort((a,b)=>a[0]-b[0]);
  for(let i=1;i<sorted.length;i++){
    if(sorted[i][0]<sorted[i-1][1])return false;
  }
  return true;
}
