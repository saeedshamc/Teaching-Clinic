// Simple deque for BFS — array with head pointer.
export class Deque<T>{
  private items:T[]=[];private head=0;
  push(x:T){this.items.push(x);}
  popleft():T|undefined{return this.head<this.items.length?this.items[this.head++]:undefined;}
  get size(){return this.items.length-this.head;}
  [Symbol.iterator](){return this.items.slice(this.head)[Symbol.iterator]();}
}
export function deque<T>():Deque<T>{return new Deque<T>();}
