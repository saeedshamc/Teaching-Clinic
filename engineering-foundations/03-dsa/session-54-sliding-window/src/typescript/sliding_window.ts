export function maxSumFixed(arr:number[],k:number):number|null{
  if(k>arr.length||k<=0)return null;
  let ws=arr.slice(0,k).reduce((a,b)=>a+b,0),best=ws;
  for(let i=k;i<arr.length;i++){ws+=arr[i]-arr[i-k];best=Math.max(best,ws);}
  return best;
}
export function longestUniqueSubstring(s:string):number{
  const seen=new Map<string,number>();let left=0,best=0;
  for(let right=0;right<s.length;right++){
    const ch=s[right];
    if(seen.has(ch)&&seen.get(ch)!>=left)left=seen.get(ch)!+1;
    seen.set(ch,right);best=Math.max(best,right-left+1);
  }
  return best;
}
function eqMap(a:Map<string,number>,b:Map<string,number>):boolean{
  if(a.size!==b.size)return false;
  for(const[k,v]of a)if(b.get(k)!==v)return false;
  return true;
}
export function minWindowSubstring(s:string,t:string):string{
  if(!s||!t||t.length>s.length)return "";
  const need=new Map<string,number>();
  for(const c of t)need.set(c,(need.get(c)||0)+1);
  let missing=need.size,left=0,bestLen=Infinity,best="";
  const win=new Map<string,number>();
  for(let right=0;right<s.length;right++){
    const ch=s[right];
    if(need.has(ch)){
      const nv=(win.get(ch)||0)+1;win.set(ch,nv);
      if(nv===need.get(ch))missing--;
    }
    while(missing===0){
      if(right-left+1<bestLen){bestLen=right-left+1;best=s.slice(left,right+1);}
      const lc=s[left];
      if(need.has(lc)){
        const cv=(win.get(lc)||0)-1;win.set(lc,cv);
        if(cv===need.get(lc)!-1)missing++;
      }
      left++;
    }
  }
  return best;
}
export function countAnagrams(s:string,p:string):number{
  if(p.length>s.length)return 0;
  const cnt=(str:string)=>{const m=new Map<string,number>();for(const c of str)m.set(c,(m.get(c)||0)+1);return m;};
  const pc=cnt(p);let sc=cnt(s.slice(0,p.length));
  let count=eqMap(pc,sc)?1:0;
  for(let i=p.length;i<s.length;i++){
    const out=s[i-p.length];
    sc.set(out,(sc.get(out)||0)-1);if(sc.get(out)===0)sc.delete(out);
    sc.set(s[i],(sc.get(s[i])||0)+1);
    if(eqMap(pc,sc))count++;
  }
  return count;
}
export function longestWithKDistinct(s:string,k:number):number{
  const freq=new Map<string,number>();let left=0,best=0;
  for(let right=0;right<s.length;right++){
    const ch=s[right];freq.set(ch,(freq.get(ch)||0)+1);
    while(freq.size>k){
      const lc=s[left];freq.set(lc,(freq.get(lc)||0)-1);
      if(freq.get(lc)===0)freq.delete(lc);
      left++;
    }
    best=Math.max(best,right-left+1);
  }
  return best;
}
