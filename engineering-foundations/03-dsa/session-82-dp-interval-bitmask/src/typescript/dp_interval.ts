export function matrixChainOrder(dims:number[]):number{
  const n=dims.length-1;
  const dp:number[][]=Array.from({length:n},()=>Array(n).fill(0));
  for(let len=2;len<=n;len++){
    for(let i=0;i<=n-len;i++){
      const j=i+len-1;
      dp[i][j]=Infinity;
      for(let k=i;k<j;k++){
        const cost=dp[i][k]+dp[k+1][j]+dims[i]*dims[k+1]*dims[j+1];
        dp[i][j]=Math.min(dp[i][j],cost);
      }
    }
  }
  return dp[0][n-1];
}
export function burstBalloons(nums:number[]):number{
  const arr=[1,...nums,1];
  const n=arr.length;
  const dp:number[][]=Array.from({length:n},()=>Array(n).fill(0));
  for(let len=2;len<n;len++){
    for(let i=0;i<n-len;i++){
      const j=i+len;
      for(let k=i+1;k<j;k++){
        dp[i][j]=Math.max(dp[i][j],dp[i][k]+dp[k][j]+arr[i]*arr[k]*arr[j]);
      }
    }
  }
  return dp[0][n-1];
}
export function tspBitmask(dist:number[][]):number{
  const n=dist.length;
  if(n<=1)return 0;
  const size=1<<n;
  const dp:number[][]=Array.from({length:size},()=>Array(n).fill(Infinity));
  dp[1][0]=0;
  for(let mask=0;mask<size;mask++){
    for(let i=0;i<n;i++){
      if(!(mask&(1<<i))||dp[mask][i]===Infinity)continue;
      for(let j=0;j<n;j++){
        if(mask&(1<<j))continue;
        const newMask=mask|(1<<j);
        dp[newMask][j]=Math.min(dp[newMask][j],dp[mask][i]+dist[i][j]);
      }
    }
  }
  const fullMask=size-1;
  let best=Infinity;
  for(let i=0;i<n;i++){
    best=Math.min(best,dp[fullMask][i]+dist[i][0]);
  }
  return best;
}
export function partitionKEqual(nums:number[],k:number):boolean{
  const total=nums.reduce((a,b)=>a+b,0);
  if(total%k!==0)return false;
  const target=total/k;
  nums.sort((a,b)=>b-a);
  if(nums[0]>target)return false;
  const buckets=new Array(k).fill(0);
  function backtrack(i:number):boolean{
    if(i===nums.length)return true;
    const seen=new Set<number>();
    for(let b=0;b<k;b++){
      if(seen.has(buckets[b]))continue;
      if(buckets[b]+nums[i]<=target){
        seen.add(buckets[b]);
        buckets[b]+=nums[i];
        if(backtrack(i+1))return true;
        buckets[b]-=nums[i];
      }
    }
    return false;
  }
  return backtrack(0);
}
export function maxSumRectangle(matrix:number[][]):number{
  if(!matrix.length||!matrix[0].length)return 0;
  const rows=matrix.length,cols=matrix[0].length;
  let maxSum=0;
  for(let top=0;top<rows;top++){
    const colSums=new Array(cols).fill(0);
    for(let bottom=top;bottom<rows;bottom++){
      for(let c=0;c<cols;c++)colSums[c]+=matrix[bottom][c];
      let cur=colSums[0],maxRect=colSums[0];
      for(let c=1;c<cols;c++){
        cur=Math.max(colSums[c],cur+colSums[c]);
        maxRect=Math.max(maxRect,cur);
      }
      maxSum=Math.max(maxSum,maxRect);
    }
  }
  return maxSum;
}
