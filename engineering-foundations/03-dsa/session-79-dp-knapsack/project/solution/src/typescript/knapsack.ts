export function knapsack01(weights:number[],values:number[],capacity:number):number{
  const n=weights.length;
  const dp:number[][]=Array.from({length:n+1},()=>Array(capacity+1).fill(0));
  for(let i=1;i<=n;i++){
    for(let w=0;w<=capacity;w++){
      dp[i][w]=dp[i-1][w];
      if(weights[i-1]<=w){
        dp[i][w]=Math.max(dp[i][w],dp[i-1][w-weights[i-1]]+values[i-1]);
      }
    }
  }
  return dp[n][capacity];
}
export function knapsack01Space(weights:number[],values:number[],capacity:number):number{
  const dp=new Array(capacity+1).fill(0);
  for(let i=0;i<weights.length;i++){
    for(let w=capacity;w>=weights[i];w--){
      dp[w]=Math.max(dp[w],dp[w-weights[i]]+values[i]);
    }
  }
  return dp[capacity];
}
export function unboundedKnapsack(weights:number[],values:number[],capacity:number):number{
  const dp=new Array(capacity+1).fill(0);
  for(let w=1;w<=capacity;w++){
    for(let i=0;i<weights.length;i++){
      if(weights[i]<=w){
        dp[w]=Math.max(dp[w],dp[w-weights[i]]+values[i]);
      }
    }
  }
  return dp[capacity];
}
export function subsetSum(nums:number[],target:number):boolean{
  const dp=new Array(target+1).fill(false);
  dp[0]=true;
  for(const num of nums){
    for(let s=target;s>=num;s--){
      if(dp[s-num])dp[s]=true;
    }
  }
  return dp[target];
}
export function coinChange(coins:number[],amount:number):number{
  const dp=new Array(amount+1).fill(Infinity);
  dp[0]=0;
  for(let a=1;a<=amount;a++){
    for(const coin of coins){
      if(coin<=a)dp[a]=Math.min(dp[a],dp[a-coin]+1);
    }
  }
  return dp[amount]===Infinity?-1:dp[amount];
}
export function coinChangeWays(coins:number[],amount:number):number{
  const dp=new Array(amount+1).fill(0);
  dp[0]=1;
  for(const coin of coins){
    for(let a=coin;a<=amount;a++){
      dp[a]+=dp[a-coin];
    }
  }
  return dp[amount];
}
