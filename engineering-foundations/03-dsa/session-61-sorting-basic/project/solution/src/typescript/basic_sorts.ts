export function bubbleSort(arr:number[]):number[]{
  const a=[...arr];const n=a.length;
  for(let i=0;i<n;i++){
    let swapped=false;
    for(let j=0;j<n-1-i;j++){
      if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];swapped=true;}
    }
    if(!swapped)break;
  }
  return a;
}
export function selectionSort(arr:number[]):number[]{
  const a=[...arr];const n=a.length;
  for(let i=0;i<n;i++){
    let m=i;
    for(let j=i+1;j<n;j++)if(a[j]<a[m])m=j;
    if(m!==i)[a[i],a[m]]=[a[m],a[i]];
  }
  return a;
}
export function insertionSort(arr:number[]):number[]{
  const a=[...arr];
  for(let i=1;i<a.length;i++){
    const key=a[i];let j=i-1;
    while(j>=0&&a[j]>key){a[j+1]=a[j];j--;}
    a[j+1]=key;
  }
  return a;
}
export function isSorted(arr:number[]):boolean{
  return arr.every((v,i)=>i===0||arr[i-1]<=v);
}
