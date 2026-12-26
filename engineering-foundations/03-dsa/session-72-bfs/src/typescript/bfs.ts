import { Graph } from './graphs.ts';
export function bfs(graph:Graph,start:string|number):(string|number)[]{
  const seen=new Set([start]);const q=[start];const order:(string|number)[]=[];
  while(q.length){
    const u=q.shift()!;order.push(u);
    for(const[v]of graph.neighbors(u)){
      if(!seen.has(v)){seen.add(v);q.push(v);}
    }
  }
  return order;
}
export function bfsLevels(graph:Graph,start:string|number):(string|number)[][]{
  const seen=new Set([start]);const q=[start];const levels:(string|number)[][]=[];
  while(q.length){
    const level:(string|number)[]=[];
    const levelSize=q.length;
    for(let i=0;i<levelSize;i++){
      const u=q.shift()!;level.push(u);
      for(const[v]of graph.neighbors(u)){
        if(!seen.has(v)){seen.add(v);q.push(v);}
      }
    }
    levels.push(level);
  }
  return levels;
}
export function bfsShortestPath(graph:Graph,start:string|number,end:string|number):(string|number)[]|null{
  if(start===end)return[start];
  const seen=new Set([start]);const parent=new Map<string|number,string|number|null>([[start,null]]);
  const q=[start];
  while(q.length){
    const u=q.shift()!;
    for(const[v]of graph.neighbors(u)){
      if(!seen.has(v)){
        seen.add(v);parent.set(v,u);
        if(v===end){
          const path:[string|number]=[v];
          let cur=v;
          while(parent.get(cur)!==null){cur=parent.get(cur)!;path.push(cur);}
          return path.reverse();
        }
        q.push(v);
      }
    }
  }
  return null;
}
export function bfsDistances(graph:Graph,start:string|number):Map<string|number,number>{
  const dist=new Map<string|number,number>([[start,0]]);
  const q=[start];
  while(q.length){
    const u=q.shift()!;
    for(const[v]of graph.neighbors(u)){
      if(!dist.has(v)){dist.set(v,dist.get(u)!+1);q.push(v);}
    }
  }
  return dist;
}
