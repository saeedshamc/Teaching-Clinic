export function longestIncreasingSubsequence(nums:number[]):number{
  if(!nums.length)return 0;
  const dp=new Array(nums.length).fill(1);
  for(let i=0;i<nums.length;i++){
    for(let j=0;j<i;j++){
      if(nums[j]<nums[i])dp[i]=Math.max(dp[i],dp[j]+1);
    }
  }
  return Math.max(...dp);
}
export function lisBinarySearch(nums:number[]):number{
  const tails:number[]=[];
  for(const num of nums){
    let lo=0,hi=tails.length;
    while(lo<hi){
      const mid=(lo+hi)>>1;
      if(tails[mid]<num)lo=mid+1;else hi=mid;
    }
    if(lo===tails.length)tails.push(num);
    else tails[lo]=num;
  }
  return tails.length;
}
export function longestCommonSubsequence(s1:string,s2:string):number{
  const m=s1.length,n=s2.length;
  const dp:number[][]=Array.from({length:m+1},()=>Array(n+1).fill(0));
  for(let i=1;i<=m;i++){
    for(let j=1;j<=n;j++){
      if(s1[i-1]===s2[j-1])dp[i][j]=dp[i-1][j-1]+1;
      else dp[i][j]=Math.max(dp[i-1][j],dp[i][j-1]);
    }
  }
  return dp[m][n];
}
export function editDistance(s1:string,s2:string):number{
  const m=s1.length,n=s2.length;
  const dp:number[][]=Array.from({length:m+1},()=>Array(n+1).fill(0));
  for(let i=0;i<=m;i++)dp[i][0]=i;
  for(let j=0;j<=n;j++)dp[0][j]=j;
  for(let i=1;i<=m;i++){
    for(let j=1;j<=n;j++){
      if(s1[i-1]===s2[j-1])dp[i][j]=dp[i-1][j-1];
      else dp[i][j]=1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
    }
  }
  return dp[m][n];
}
export function maxSubarray(nums:number[]):number{
  if(!nums.length)return 0;
  let maxSum=nums[0],curSum=nums[0];
  for(let i=1;i<nums.length;i++){
    curSum=Math.max(nums[i],curSum+nums[i]);
    maxSum=Math.max(maxSum,curSum);
  }
  return maxSum;
}
export function maxProductSubarray(nums:number[]):number{
  if(!nums.length)return 0;
  let maxProd=nums[0],minProd=nums[0],result=nums[0];
  for(let i=1;i<nums.length;i++){
    const num=nums[i];
    const candidates=[num,maxProd*num,minProd*num];
    maxProd=Math.max(...candidates);
    minProd=Math.min(...candidates);
    result=Math.max(result,maxProd);
  }
  return result;
}
export function uniquePaths(m:number,n:number):number{
  const dp:number[][]=Array.from({length:m},()=>Array(n).fill(1));
  for(let i=1;i<m;i++){
    for(let j=1;j<n;j++){
      dp[i][j]=dp[i-1][j]+dp[i][j-1];
    }
  }
  return dp[m-1][n-1];
}
