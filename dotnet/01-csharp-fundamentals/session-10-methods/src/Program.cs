// جلسه ۱۰ — متدها

// value parameter (پیش‌فرض)
static void Show(int x) => Console.WriteLine($"x={x}");

// ref
static void Double(ref int x) => x *= 2;
int n = 5; Double(ref n);   // n = 10

// out
static bool TryDouble(string s, out int result)
{
    if (int.TryParse(s, out int v)) { result = v * 2; return true; }
    result = 0; return false;
}
bool ok = TryDouble("21", out int doubled);
Console.WriteLine($"ok={ok}, doubled={doubled}");

// params
static int Sum(params int[] nums) => nums.Sum();
Console.WriteLine($"Sum(1,2,3,4)={Sum(1,2,3,4)}");

// optional + named
static void Greet(string name, string greeting = "سلام") => Console.WriteLine($"{greeting} {name}");
Greet("سارا", greeting: "درود");

// tuple return
static (int sum, int diff) Calc(int a, int b) => (a + b, a - b);
var (s, d) = Calc(10, 3);
Console.WriteLine($"sum={s}, diff={d}");

// overload (نام متفاوت برای جلوگیری از تداخل در top-level)
static int Add(int a, int b) => a + b;
static double AddDouble(double a, double b) => a + b;
Console.WriteLine($"Add int={Add(1,2)}, double={AddDouble(1.5,2.5)}");
