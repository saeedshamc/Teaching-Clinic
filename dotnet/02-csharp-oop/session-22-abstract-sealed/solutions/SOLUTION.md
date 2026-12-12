# پاسخ تمرین‌های جلسه ۲۲

## آسان
1. `abstract class Vehicle{public abstract void Move();} class Car:Vehicle{public override void Move()=>...}`
2. `public sealed class Config{...}`
3. `public class A{public virtual void M(){}} public class B:A{public sealed override void M(){}}`

## متوسط
4. `abstract class ReportGenerator{public void Generate(){var d=CollectData();var f=Format(d);Save(f);} protected abstract string CollectData(); protected abstract string Format(string d);}`
5. `abstract class Entity{protected Guid Id{get;}protected Entity(){Id=Guid.NewGuid();}}`

## سخت
```csharp
abstract class PaymentProcessor{
  public void Process(){if(!Validate())throw...;DoProcess();SendReceipt();}
  protected abstract bool Validate(); protected abstract void DoProcess();
  protected virtual void SendReceipt()=>Console.WriteLine("رسید ارسال شد");
}```
