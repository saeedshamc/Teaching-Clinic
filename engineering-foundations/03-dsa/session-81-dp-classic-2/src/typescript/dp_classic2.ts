export function wordBreak(s:string,wordDict:string[]):boolean{
  const words=new Set(wordDict);
  const dp=new Array(s.length+1).fill(false);
  dp[0]=true;
  for(let i=1;i<=s.length;i++){
    for(let j=0;j<i;j++){
      if(dp[j]&&words.has(s.substring(j,i))){dp[i]=true;break;}
    }
  }
  return dp[s.length];
}
export function minWordBreak(s:string,wordDict:string[]):number{
  const words=new Set(wordDict);
  const dp=new Array(s.length+1).fill(Infinity);
  dp[0]=0;
  for(let i=1;i<=s.length;i++){
    for(let j=0;j<i;j++){
      if(dp[j]!==Infinity&&words.has(s.substring(j,i))){
        dp[i]=Math.min(dp[i],dp[j]+1);
      }
    }
  }
  return dp[s.length]===Infinity?-1:dp[s.length];
}
export function longestPalindromicSubstring(s:string):string{
  if(!s.length)return'';
  function expand(left:number,right:number):string{
    while(left>=0&&right<s.length&&s[left]===s[right]){left--;right++;}
    return s.substring(left+1,right);
  }
  let best='';
  for(let i=0;i<s.length;i++){
    const p1=expand(i,i);
    const p2=expand(i,i+1);
    if(p1.length>best.length)best=p1;
    if(p2.length>best.length)best=p2;
  }
  return best;
}
export function palindromePartitioningMinCuts(s:string):number{
  const n=s.length;
  const isPal:boolean[][]=Array.from({length:n},()=>Array(n).fill(false));
  for(let i=0;i<n;i++)isPal[i][i]=true;
  for(let len=2;len<=n;len++){
    for(let i=0;i<=n-len;i++){
      const j=i+len-1;
      isPal[i][j]=s[i]===s[j]&&(len===2||isPal[i+1][j-1]);
    }
  }
  const dp=new Array(n+1).fill(Infinity);
  dp[0]=-1;
  for(let i=1;i<=n;i++){
    for(let j=0;j<i;j++){
      if(isPal[j][i-1])dp[i]=Math.min(dp[i],dp[j]+1);
    }
  }
  return dp[n];
}
export function maxProfitJobScheduling(startTime:number[],endTime:number[],profit:number[]):number{
  const n=startTime.length;
  const jobs=startTime.map((s,i)=>[s,endTime[i],profit[i]] as [number,number,number])
    .sort((a,b)=>a[1]-b[1]);
  const dp=new Array(n+1).fill(0);
  for(let i=1;i<=n;i++){
    const[s,e,p]=jobs[i-1];
    let j=i-1;
    while(j>0&&jobs[j-1][1]>s)j--;
    dp[i]=Math.max(dp[i-1],dp[j]+p);
  }
  return dp[n];
}
