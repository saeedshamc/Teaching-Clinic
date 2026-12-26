export type Edge = [string|number, string|number, number];
export class Graph{
  adj = new Map<string|number, Array<[string|number,number]>>();
  nodes = new Set<string|number>();
  addNode(n:string|number){this.nodes.add(n);if(!this.adj.has(n))this.adj.set(n,[]);}
  addEdge(u:string|number,v:string|number,w=1){
    this.addNode(u);this.addNode(v);
    this.adj.get(u)!.push([v,w]);
  }
  addUndirected(u:string|number,v:string|number,w=1){
    this.addEdge(u,v,w);this.addEdge(v,u,w);
  }
  neighbors(n:string|number){return this.adj.get(n)??[];}
  hasNode(n:string|number){return this.nodes.has(n);}
  degree(n:string|number){return (this.adj.get(n)??[]).length;}
  vertices(){return this.nodes;}
}
export function buildFromEdges(n:number,edges:Edge[]):Graph{
  const g=new Graph();
  for(let i=0;i<n;i++)g.addNode(i);
  for(const[u,v,w]of edges)g.addUndirected(u,v,w);
  return g;
}
export function hasPath(g:Graph,start:string|number,end:string|number):boolean{
  if(start===end)return true;
  const seen=new Set([start]);const q=[start];
  while(q.length){
    const u=q.shift()!;
    for(const[v]of g.neighbors(u)){
      if(v===end)return true;
      if(!seen.has(v)){seen.add(v);q.push(v);}
    }
  }
  return false;
}
export function connectedComponents(g:Graph):(string|number)[][]{
  const seen=new Set<string|number>();const comps:(string|number)[][]=[];
  for(const node of g.nodes){
    if(seen.has(node))continue;
    const comp:(string|number)[]=[];
    const q=[node];seen.add(node);
    while(q.length){
      const u=q.shift()!;comp.push(u);
      for(const[v]of g.neighbors(u)){
        if(!seen.has(v)){seen.add(v);q.push(v);}
      }
    }
    comps.push(comp);
  }
  return comps;
}
