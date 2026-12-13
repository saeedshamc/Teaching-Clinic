namespace Patterns130.Structural;

// Legacy interface
public class LegacyPrinter
{
    public void PrintLegacy(string text) => Console.WriteLine($"[Legacy] {text}");
}

// Modern interface
public interface IPrinter
{
    void Print(string text);
}

// Adapter
public class PrinterAdapter : IPrinter
{
    private readonly LegacyPrinter _legacyPrinter;
    public PrinterAdapter(LegacyPrinter legacyPrinter) => _legacyPrinter = legacyPrinter;
    public void Print(string text) => _legacyPrinter.PrintLegacy(text);
}
