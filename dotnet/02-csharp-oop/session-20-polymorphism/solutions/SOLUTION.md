# پاسخ تمرین‌های جلسه ۲۰

## آسان
1. `foreach(var a in animals) if(a is Dog d) ...`
2. `Animal a = new Dog(); Dog d = (Dog)a;` یا `a as Dog`
3. `new` → متد جدا؛ `override` → جایگزین. تست با reference type متفاوت.

## متوسط
4. `abstract class Shape{public abstract double Area();public abstract double Perimeter();}`
5. `switch(obj){case Dog d:...; case Cat c:...; default:...}`

## سخت
```csharp
interface IVisitor{ double Visit(Circle c); double Visit(Rect r); }
abstract class Shape{ public abstract double Accept(IVisitor v); }
class Circle:Shape{ public override double Accept(IVisitor v)=>v.Visit(this); }
class AreaVisitor:IVisitor{ public double Visit(Circle c)=>Math.PI*c.R*c.R; ...}
```
