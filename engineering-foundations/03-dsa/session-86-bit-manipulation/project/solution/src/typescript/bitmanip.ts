export function countSetBits(n:number):number{
  let count=0;
  while(n){n&=n-1;count++;}
  return count;
}
export function isPowerOfTwo(n:number):boolean{
  return n>0&&(n&(n-1))===0;
}
export function singleNumber(nums:number[]):number{
  let result=0;
  for(const num of nums)result^=num;
  return result;
}
export function singleNumberII(nums:number[]):number{
  let ones=0,twos=0;
  for(const num of nums){
    twos|=ones&num;
    ones^=num;
    const threes=ones&twos;
    ones&=~threes;
    twos&=~threes;
  }
  return ones;
}
export function reverseBits(n:number,bits=32):number{
  let result=0;
  for(let i=0;i<bits;i++){
    result=(result<<1)|(n&1);
    n>>>=1;
  }
  return result>>>0;
}
export function missingNumber(nums:number[]):number{
  let xorAll=0;
  for(let i=0;i<=nums.length;i++)xorAll^=i;
  for(const num of nums)xorAll^=num;
  return xorAll;
}
export function maximumXor(nums:number[]):number{
  let maxXor=0,mask=0;
  for(let bit=31;bit>=0;bit--){
    mask|=(1<<bit);
    const prefixes=new Set<number>();
    for(const num of nums)prefixes.add(num&mask);
    const candidate=maxXor|(1<<bit);
    for(const p of prefixes){
      if(prefixes.has(p^candidate)){maxXor=candidate;break;}
    }
  }
  return maxXor;
}
export function countBits(n:number):number{
  if(n===0)return 0;
  let p=1;
  while(p*2<=n)p*=2;
  const lower=(p/2)*(Math.log2(p));
  return n-p>0?lower+p+countBits(n-p):lower+(n-p+1);
}
