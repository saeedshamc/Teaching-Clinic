// پاسخ پروژهٔ جلسه ۴۸
public abstract record Expression;
public record Number(double Value) : Expression;
public record Add(Expression Left, Expression Right) : Expression;
public record Subtract(Expression Left, Expression Right) : Expression;
public record Multiply(Expression Left, Expression Right) : Expression;
public record Divide(Expression Left, Expression Right) : Expression;

public static class Evaluator
{
    public static double Evaluate(Expression expr) => expr switch
    {
        Number n => n.Value,
        Add a => Evaluate(a.Left) + Evaluate(a.Right),
        Subtract s => Evaluate(s.Left) - Evaluate(s.Right),
        Multiply m => Evaluate(m.Left) * Evaluate(m.Right),
        Divide d when Evaluate(d.Right) != 0 => Evaluate(d.Left) / Evaluate(d.Right),
        Divide => throw new DivideByZeroException(),
        _ => throw new ArgumentException("Unknown expression")
    };

    public static string Print(Expression expr) => expr switch
    {
        Number n => n.Value.ToString("F2"),
        Add a => $"({Print(a.Left)} + {Print(a.Right)})",
        Subtract s => $"({Print(s.Left)} - {Print(s.Right)})",
        Multiply m => $"({Print(m.Left)} * {Print(m.Right)})",
        Divide d => $"({Print(d.Left)} / {Print(d.Right)})",
        _ => "?"
    };
}

// (2 + 3) * 4
Expression expr = new Multiply(
    new Add(new Number(2), new Number(3)),
    new Number(4)
);

Console.WriteLine($"Expression: {Evaluator.Print(expr)}");
Console.WriteLine($"Result: {Evaluator.Evaluate(expr)}");
