export function wordSearch(board:string[][],word:string):boolean{
  if(!board.length||!word.length)return false;
  const rows=board.length,cols=board[0].length;
  const dirs=[[0,1],[0,-1],[1,0],[-1,0]];
  function backtrack(r:number,c:number,idx:number,visited:Set<string>):boolean{
    if(idx===word.length)return true;
    if(r<0||r>=rows||c<0||c>=cols)return false;
    const key=`${r},${c}`;
    if(visited.has(key)||board[r][c]!==word[idx])return false;
    visited.add(key);
    for(const[dr,dc]of dirs){
      if(backtrack(r+dr,c+dc,idx+1,visited))return true;
    }
    visited.delete(key);
    return false;
  }
  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      if(board[r][c]===word[0]&&backtrack(r,c,0,new Set()))return true;
    }
  }
  return false;
}
export function solveSudoku(board:number[][]):boolean{
  function isValid(r:number,c:number,num:number):boolean{
    for(let i=0;i<9;i++){
      if(board[r][i]===num||board[i][c]===num)return false;
    }
    const br=Math.floor(r/3)*3,bc=Math.floor(c/3)*3;
    for(let i=br;i<br+3;i++){
      for(let j=bc;j<bc+3;j++){
        if(board[i][j]===num)return false;
      }
    }
    return true;
  }
  function backtrack():boolean{
    for(let r=0;r<9;r++){
      for(let c=0;c<9;c++){
        if(board[r][c]===0){
          for(let num=1;num<=9;num++){
            if(isValid(r,c,num)){
              board[r][c]=num;
              if(backtrack())return true;
              board[r][c]=0;
            }
          }
          return false;
        }
      }
    }
    return true;
  }
  return backtrack();
}
export function letterCombinations(digits:string):string[]{
  if(!digits.length)return[];
  const mapping:Record<string,string>={'2':'abc','3':'def','4':'ghi','5':'jkl',
    '6':'mno','7':'pqrs','8':'tuv','9':'wxyz'};
  const result:string[]=[];
  function backtrack(idx:number,path:string){
    if(idx===digits.length){result.push(path);return;}
    for(const ch of mapping[digits[idx]]){
      backtrack(idx+1,path+ch);
    }
  }
  backtrack(0,'');
  return result;
}
export function mazeSolve(maze:number[][],start:[number,number],end:[number,number]):[number,number][]|null{
  const rows=maze.length,cols=maze[0].length;
  const path:[number,number][]=[];
  const visited=new Set<string>();
  function backtrack(r:number,c:number):boolean{
    if(r===end[0]&&c===end[1])return true;
    if(r<0||r>=rows||c<0||c>=cols)return false;
    const key=`${r},${c}`;
    if(maze[r][c]===1||visited.has(key))return false;
    visited.add(key);
    path.push([r,c]);
    for(const[dr,dc]of[[0,1],[0,-1],[1,0],[-1,0]]){
      if(backtrack(r+dr,c+dc))return true;
    }
    path.pop();
    return false;
  }
  if(backtrack(start[0],start[1])){path.push(end);return path;}
  return null;
}
