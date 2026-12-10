# پاسخ تمرین‌های جلسه ۱۸

## آسان
1. `set { if(value<-50||value>50) throw...; _c=value; }`
2. `private int _x; public int X{get=>_x;set=>_x=value;}`
3. `public IReadOnlyList<int> Items=>_items;`

## متوسط
4. ```csharp
public decimal Discount{get;set;}
public decimal Price{get;set;}
// در setter Price: if(Discount>value) Discount=value;
// یا بررسی در هر دو setter```
5. `set{ if(_start!=default && value<=_start) throw...; _end=value; }`

## سخت
```csharp
class FixedStack{
  private int[] _items; private int _top;
  public FixedStack(int cap){_items=new int[cap];}
  public void Push(int x){if(_top>=_items.Length)throw new StackOverflowException();_items[_top++]=x;}
  public int Pop(){if(_top==0)throw new InvalidOperationException();return _items[--_top];}
}```
