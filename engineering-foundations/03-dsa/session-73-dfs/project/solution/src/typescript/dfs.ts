import { Graph } from './graphs.ts';
export function dfsRecursive(graph:Graph,start:string|number):(string|number)[]{
  const seen=new Set<string|number>();const order:(string|number)[]=[];
  function _dfs(u:string|number){
    seen.add(u);order.push(u);
    for(const[v]of graph.neighbors(u)){
      if(!seen.has(v))_dfs(v);
    }
  }
  _dfs(start);
  return order;
}
export function dfsIterative(graph:Graph,start:string|number):(string|number)[]{
  const seen=new Set<string|number>();const order:(string|number)[]=[];
  const stack=[start];
  while(stack.length){
    const u=stack.pop()!;
    if(seen.has(u))continue;
    seen.add(u);order.push(u);
    const nbrs=graph.neighbors(u);
    for(let i=nbrs.length-1;i>=0;i--){
      const[v]=nbrs[i];
      if(!seen.has(v))stack.push(v);
    }
  }
  return order;
}
export function dfsHasPath(graph:Graph,start:string|number,end:string|number):boolean{
  if(start===end)return true;
  const seen=new Set([start]);const stack=[start];
  while(stack.length){
    const u=stack.pop()!;
    for(const[v]of graph.neighbors(u)){
      if(v===end)return true;
      if(!seen.has(v)){seen.add(v);stack.push(v);}
    }
  }
  return false;
}
export function dfsCycleDetect(graph:Graph):boolean{
  const WHITE=0,GRAY=1,BLACK=2;
  const color=new Map<string|number,number>();
  function _dfs(u:string|number):boolean{
    color.set(u,GRAY);
    for(const[v]of graph.neighbors(u)){
      const c=color.get(v)??WHITE;
      if(c===GRAY)return true;
      if(c===WHITE&&_dfs(v))return true;
    }
    color.set(u,BLACK);
    return false;
  }
  for(const node of graph.nodes){
    if((color.get(node)??WHITE)===WHITE&&_dfs(node))return true;
  }
  return false;
}
export function dfsTopologicalSort(graph:Graph):(string|number)[]{
  const visited=new Set<string|number>();const stack:(string|number)[]=[];
  function _dfs(u:string|number){
    visited.add(u);
    for(const[v]of graph.neighbors(u)){
      if(!visited.has(v))_dfs(v);
    }
    stack.push(u);
  }
  for(const node of graph.nodes){
    if(!visited.has(node))_dfs(node);
  }
  return stack.reverse();
}
