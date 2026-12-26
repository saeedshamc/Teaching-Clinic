export function activitySelection(start:number[],end:number[]):number[]{
  const n=start.length;
  const activities=start.map((s,i)=>({s,e:end[i],i}))
    .sort((a,b)=>a.e-b.e);
  const selected:number[]=[];
  let lastEnd=-Infinity;
  for(const a of activities){
    if(a.s>=lastEnd){
      selected.push(a.i);
      lastEnd=a.e;
    }
  }
  return selected;
}
export function jumpGame(nums:number[]):boolean{
  if(nums.length<=1)return true;
  let maxReach=0;
  for(let i=0;i<nums.length-1;i++){
    if(i>maxReach)return false;
    maxReach=Math.max(maxReach,i+nums[i]);
    if(maxReach>=nums.length-1)return true;
  }
  return false;
}
export function jumpGameII(nums:number[]):number{
  if(nums.length<=1)return 0;
  let jumps=0,currentEnd=0,farthest=0;
  for(let i=0;i<nums.length-1;i++){
    farthest=Math.max(farthest,i+nums[i]);
    if(i===currentEnd){
      jumps++;
      currentEnd=farthest;
    }
  }
  return jumps;
}
export function coinChangeGreedy(coins:number[],amount:number):number{
  const sorted=[...coins].sort((a,b)=>b-a);
  let count=0;
  for(const coin of sorted){
    while(amount>=coin){amount-=coin;count++;}
  }
  return amount===0?count:-1;
}
export function meetingRooms(intervals:[number,number][]):number{
  if(!intervals.length)return 0;
  const events:[number,number][]=[];
  for(const[s,e]of intervals){
    events.push([s,1],[e,-1]);
  }
  events.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  let rooms=0,maxRooms=0;
  for(const[,delta]of events){
    rooms+=delta;
    maxRooms=Math.max(maxRooms,rooms);
  }
  return maxRooms;
}
