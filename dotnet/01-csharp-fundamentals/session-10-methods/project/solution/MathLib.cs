// پاسخ پروژهٔ جلسه ۱۰ — MathLib.cs
public static class MathLib
{
    public static double Add(double a, double b) => a + b;
    public static double Subtract(double a, double b) => a - b;
    public static double Multiply(double a, double b) => a * b;
    public static double? Divide(double a, double b) => b == 0 ? null : a / b;
    public static double Power(double a, int n) => Math.Pow(a, n);

    public static bool IsPrime(int n)
    {
        if (n < 2) return false;
        for (int i = 2; i <= Math.Sqrt(n); i++)
            if (n % i == 0) return false;
        return true;
    }

    public static long Fibonacci(int n)
    {
        long a = 0, b = 1;
        for (int i = 0; i < n; i++) { (a, b) = (b, a + b); }
        return a;
    }
}
