# پاسخ تمرین‌های جلسه ۱۹

## آسان
1. `class Vehicle{public virtual void Move()=>...} class Car:Vehicle{public override void Move()=>...}`
2. `public Car(string model):base(model){}`
3. `public virtual string Describe()=>"Vehicle"; public override string Describe()=>"Car";`

## متوسط
4. `class Manager:Employee{public int TeamSize{get;set;}}`
5. `public sealed class FinalReport{...}`

## سخت
```csharp
abstract class Shape{public abstract double Area();public abstract double Perimeter();}
class Circle:Shape{public double R{get;set;} public override double Area()=>Math.PI*R*R; ...}
class Rectangle:Shape{public double W,H{get;set;} ...}
class Triangle:Shape{public double A,B,C{get;set;} // Heron
  public override double Area(){double s=(A+B+C)/2;return Math.Sqrt(s*(s-A)*(s-B)*(s-C));}
  public override double Perimeter()=>A+B+C;}
// usage: Shape[] shapes={new Circle{R=1},new Rectangle{W=2,H=3},...}; shapes.Sum(s=>s.Area())
```
