# پاسخ تمرین‌های جلسه ۱۶

## آسان
1. `class Book{public string Title{get;set;}=""; ...}` و `new Book{...}`.
2. `class Rectangle{public double W,H; public double Area()=>W*H;}`
3. object initializer — همان تمرین ۱.

## متوسط
4. ```csharp
class BankAccount{
  private decimal _balance;
  public decimal Balance{get=>_balance; private set=>_balance=value;}
  public void Withdraw(decimal amt){
    if(amt>_balance) throw new InvalidOperationException("موجودی ناکافی");
    _balance-=amt;
  }
}```
5. `public static int AccountCount;` در constructor افزایش دهید.

## سخت
```csharp
class Student{
  public List<int> Grades=new();
  public void AddGrade(int g)=>Grades.Add(g);
  public double Average()=>Grades.Average();
  public bool IsPassing()=>Average()>=10;
}
```
