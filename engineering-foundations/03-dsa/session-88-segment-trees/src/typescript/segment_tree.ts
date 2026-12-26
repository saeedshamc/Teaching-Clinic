export class SegmentTree {
  private n: number;
  private tree: number[];
  constructor(arr: number[]) {
    this.n = arr.length;
    this.tree = new Array(4 * this.n).fill(0);
    if (this.n) this.build(arr, 1, 0, this.n - 1);
  }
  private build(arr:number[],node:number,start:number,end:number){
    if(start===end){this.tree[node]=arr[start];return;}
    const mid=(start+end)>>1;
    this.build(arr,2*node,start,mid);
    this.build(arr,2*node+1,mid+1,end);
    this.tree[node]=this.tree[2*node]+this.tree[2*node+1];
  }
  update(index:number,value:number){this._update(1,0,this.n-1,index,value);}
  private _update(node:number,start:number,end:number,idx:number,val:number){
    if(start===end){this.tree[node]=val;return;}
    const mid=(start+end)>>1;
    if(idx<=mid)this._update(2*node,start,mid,idx,val);
    else this._update(2*node+1,mid+1,end,idx,val);
    this.tree[node]=this.tree[2*node]+this.tree[2*node+1];
  }
  query(left:number,right:number):number{return this._query(1,0,this.n-1,left,right);}
  private _query(node:number,start:number,end:number,l:number,r:number):number{
    if(r<start||end<l)return 0;
    if(l<=start&&end<=r)return this.tree[node];
    const mid=(start+end)>>1;
    return this._query(2*node,start,mid,l,r)+this._query(2*node+1,mid+1,end,l,r);
  }
}
export class SegmentTreeLazy {
  private n: number;
  private tree: number[];
  private lazy: number[];
  constructor(arr: number[]) {
    this.n = arr.length;
    this.tree = new Array(4 * this.n).fill(0);
    this.lazy = new Array(4 * this.n).fill(0);
    if (this.n) this.build(arr, 1, 0, this.n - 1);
  }
  private build(arr:number[],node:number,start:number,end:number){
    if(start===end){this.tree[node]=arr[start];return;}
    const mid=(start+end)>>1;
    this.build(arr,2*node,start,mid);
    this.build(arr,2*node+1,mid+1,end);
    this.tree[node]=this.tree[2*node]+this.tree[2*node+1];
  }
  rangeUpdate(l:number,r:number,val:number){this._rangeUpdate(1,0,this.n-1,l,r,val);}
  private _rangeUpdate(node:number,start:number,end:number,l:number,r:number,val:number){
    if(this.lazy[node]){
      this.tree[node]+=this.lazy[node]*(end-start+1);
      if(start!==end){
        this.lazy[2*node]+=this.lazy[node];
        this.lazy[2*node+1]+=this.lazy[node];
      }
      this.lazy[node]=0;
    }
    if(r<start||end<l)return;
    if(l<=start&&end<=r){
      this.tree[node]+=val*(end-start+1);
      if(start!==end){
        this.lazy[2*node]+=val;
        this.lazy[2*node+1]+=val;
      }
      return;
    }
    const mid=(start+end)>>1;
    this._rangeUpdate(2*node,start,mid,l,r,val);
    this._rangeUpdate(2*node+1,mid+1,end,l,r,val);
    this.tree[node]=this.tree[2*node]+this.tree[2*node+1];
  }
  query(l:number,r:number):number{return this._query(1,0,this.n-1,l,r);}
  private _query(node:number,start:number,end:number,l:number,r:number):number{
    if(this.lazy[node]){
      this.tree[node]+=this.lazy[node]*(end-start+1);
      if(start!==end){
        this.lazy[2*node]+=this.lazy[node];
        this.lazy[2*node+1]+=this.lazy[node];
      }
      this.lazy[node]=0;
    }
    if(r<start||end<l)return 0;
    if(l<=start&&end<=r)return this.tree[node];
    const mid=(start+end)>>1;
    return this._query(2*node,start,mid,l,r)+this._query(2*node+1,mid+1,end,l,r);
  }
}
