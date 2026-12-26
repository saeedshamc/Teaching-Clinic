import { Graph } from './graphs.ts';
export function topoSortKahn(graph:Graph):(string|number)[]|null{
  const inDegree=new Map<string|number,number>();
  for(const n of graph.nodes)inDegree.set(n,0);
  for(const u of graph.nodes){
    for(const[v]of graph.neighbors(u)){
      inDegree.set(v,(inDegree.get(v)??0)+1);
    }
  }
  const q:(string|number)[]=[];
  for(const[n,d]of inDegree)if(d===0)q.push(n);
  const order:(string|number)[]=[];
  while(q.length){
    const u=q.shift()!;order.push(u);
    for(const[v]of graph.neighbors(u)){
      const d=(inDegree.get(v)??0)-1;
      inDegree.set(v,d);
      if(d===0)q.push(v);
    }
  }
  return order.length===graph.nodes.size?order:null;
}
export function topoSortDfs(graph:Graph):(string|number)[]{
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
export function courseSchedule(numCourses:number,prerequisites:[number,number][]):boolean{
  const adj=new Map<number,number[]>();
  const inDegree=new Array(numCourses).fill(0);
  for(const[pre,course]of prerequisites){
    if(!adj.has(pre))adj.set(pre,[]);
    adj.get(pre)!.push(course);
    inDegree[course]++;
  }
  const q:number[]=[];
  for(let i=0;i<numCourses;i++)if(inDegree[i]===0)q.push(i);
  let count=0;
  while(q.length){
    const u=q.shift()!;count++;
    for(const v of adj.get(u)??[]){
      inDegree[v]--;
      if(inDegree[v]===0)q.push(v);
    }
  }
  return count===numCourses;
}
