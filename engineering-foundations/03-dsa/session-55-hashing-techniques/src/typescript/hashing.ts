export function twoSumHash(nums:number[],target:number):number[]|null{
  const seen=new Map<number,number>();
  for(let i=0;i<nums.length;i++){
    const need=target-nums[i];
    if(seen.has(need))return [seen.get(need)!,i];
    seen.set(nums[i],i);
  }
  return null;
}
export function groupAnagrams(strs:string[]):string[][]{
  const g=new Map<string,string[]>();
  for(const s of strs){
    const key=[...s].sort().join('');
    if(!g.has(key))g.set(key,[]);
    g.get(key)!.push(s);
  }
  return [...g.values()];
}
export function topKFrequent(nums:number[],k:number):number[]{
  const f=new Map<number,number>();
  for(const x of nums)f.set(x,(f.get(x)||0)+1);
  return [...f.entries()].sort((a,b)=>b[1]-a[1]).slice(0,k).map(e=>e[0]);
}
export function subarraySum(nums:number[],k:number):number{
  const prefix=new Map<number,number>();prefix.set(0,1);
  let s=0,count=0;
  for(const x of nums){
    s+=x;
    count+=prefix.get(s-k)||0;
    prefix.set(s,(prefix.get(s)||0)+1);
  }
  return count;
}
export function longestConsecutive(nums:number[]):number{
  const s=new Set(nums);let best=0;
  for(const x of s){
    if(!s.has(x-1)){
      let y=x,len=1;
      while(s.has(y+1)){y++;len++;}
      best=Math.max(best,len);
    }
  }
  return best;
}
export function firstUniqueChar(s:string):string{
  const f=new Map<string,number>();
  for(const c of s)f.set(c,(f.get(c)||0)+1);
  for(const c of s)if(f.get(c)===1)return c;
  return '';
}
