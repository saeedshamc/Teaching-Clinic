export function subsets(nums:number[]):number[][]{
  const result:number[][]=[];
  function backtrack(start:number,path:number[]){
    result.push([...path]);
    for(let i=start;i<nums.length;i++){
      path.push(nums[i]);
      backtrack(i+1,path);
      path.pop();
    }
  }
  backtrack(0,[]);
  return result;
}
export function permutations(nums:number[]):number[][]{
  const result:number[][]=[];
  const used=new Array(nums.length).fill(false);
  function backtrack(path:number[]){
    if(path.length===nums.length){result.push([...path]);return;}
    for(let i=0;i<nums.length;i++){
      if(!used[i]){
        used[i]=true;
        path.push(nums[i]);
        backtrack(path);
        path.pop();
        used[i]=false;
      }
    }
  }
  backtrack([]);
  return result;
}
export function combinationSum(candidates:number[],target:number):number[][]{
  const result:number[][]=[];
  const sorted=[...candidates].sort((a,b)=>a-b);
  function backtrack(start:number,remaining:number,path:number[]){
    if(remaining===0){result.push([...path]);return;}
    for(let i=start;i<sorted.length;i++){
      if(sorted[i]>remaining)break;
      path.push(sorted[i]);
      backtrack(i,remaining-sorted[i],path);
      path.pop();
    }
  }
  backtrack(0,target,[]);
  return result;
}
export function nQueens(n:number):number[][]{
  const result:number[][]=[];
  const cols=new Set<number>(),diag1=new Set<number>(),diag2=new Set<number>();
  function backtrack(row:number,path:number[]){
    if(row===n){result.push([...path]);return;}
    for(let col=0;col<n;col++){
      if(cols.has(col)||diag1.has(row+col)||diag2.has(row-col))continue;
      cols.add(col);diag1.add(row+col);diag2.add(row-col);
      path.push(col);
      backtrack(row+1,path);
      path.pop();
      cols.delete(col);diag1.delete(row+col);diag2.delete(row-col);
    }
  }
  backtrack(0,[]);
  return result;
}
export function generateParentheses(n:number):string[]{
  const result:string[]=[];
  function backtrack(path:string,open:number,close:number){
    if(path.length===2*n){result.push(path);return;}
    if(open<n)backtrack(path+'(',open+1,close);
    if(close<open)backtrack(path+')',open,close+1);
  }
  backtrack('',0,0);
  return result;
}
