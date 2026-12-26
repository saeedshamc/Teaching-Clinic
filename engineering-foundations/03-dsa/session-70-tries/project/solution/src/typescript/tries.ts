class TrieNode{
  children=new Map<string,TrieNode>();isEnd=false;
}
export class Trie{
  root=new TrieNode();
  insert(word:string):void{
    let node=this.root;
    for(const ch of word){
      if(!node.children.has(ch))node.children.set(ch,new TrieNode());
      node=node.children.get(ch)!;
    }
    node.isEnd=true;
  }
  private find(s:string):TrieNode|null{
    let node=this.root;
    for(const ch of s){
      if(!node.children.has(ch))return null;
      node=node.children.get(ch)!;
    }
    return node;
  }
  search(word:string):boolean{
    const n=this.find(word);return n!==null&&n.isEnd;
  }
  startsWith(prefix:string):boolean{return this.find(prefix)!==null;}
  getWordsWithPrefix(prefix:string):string[]{
    const node=this.find(prefix);
    if(!node)return[];
    const res:string[]=[];
    const dfs=(n:TrieNode,path:string)=>{
      if(n.isEnd)res.push(path);
      for(const[ch,c]of n.children)dfs(c,path+ch);
    };
    dfs(node,prefix);
    return res;
  }
  countWordsWithPrefix(prefix:string):number{
    const node=this.find(prefix);
    if(!node)return 0;
    let count=0;
    const dfs=(n:TrieNode)=>{
      if(n.isEnd)count++;
      for(const c of n.children.values())dfs(c);
    };
    dfs(node);
    return count;
  }
}
export function wordBreak(s:string,wordDict:string[]):boolean{
  const trie=new Trie();
  for(const w of wordDict)trie.insert(w);
  const memo=new Map<number,boolean>();
  function can(i:number):boolean{
    if(i===s.length)return true;
    if(memo.has(i))return memo.get(i)!;
    let node=trie.root;
    for(let j=i;j<s.length;j++){
      const ch=s[j];
      if(!node.children.has(ch))break;
      node=node.children.get(ch)!;
      if(node.isEnd&&can(j+1)){memo.set(i,true);return true;}
    }
    memo.set(i,false);return false;
  }
  return can(0);
}
