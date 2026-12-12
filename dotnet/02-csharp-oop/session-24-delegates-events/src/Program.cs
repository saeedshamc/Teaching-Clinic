// جلسه ۲۴ — Delegate و Event

// ۱. Delegate ساده
MathOp op = Add;
Console.WriteLine($"Add: {op(5, 3)}");
op = (a, b) => a * b;   // lambda
Console.WriteLine($"Mul lambda: {op(5, 3)}");

static int Add(int a, int b) => a + b;

// ۲. Func/Action
Func<int, int, int> multiply = (a, b) => a * b;
Action<string> print = Console.WriteLine;
Predicate<int> isEven = n => n % 2 == 0;
print($"10*4={multiply(10, 4)}, 4 even? {isEven(4)}");

// ۳. Event — دکمه
var btn = new Button();
btn.Clicked += () => Console.WriteLine("کلیک اول");
btn.Clicked += () => Console.WriteLine("کلیک دوم");
btn.Press();

// ۴. Event با داده — ترموستات
var thermo = new Thermostat();
thermo.TemperatureChanged += (s, t) => Console.WriteLine($"دما تغییر کرد: {t}°C (از {s})");
thermo.Temperature = 22;
thermo.Temperature = 25;

delegate int MathOp(int a, int b);

public class Button
{
    public event Action? Clicked;
    public void Press() => Clicked?.Invoke();
}

public class Thermostat
{
    private double _temp;
    public event Action<Thermostat, double>? TemperatureChanged;
    public double Temperature
    {
        get => _temp;
        set { _temp = value; TemperatureChanged?.Invoke(this, value); }
    }
}
