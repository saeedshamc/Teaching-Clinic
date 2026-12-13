// جلسه ۵۱ — Span و Memory

// ۱. stackalloc با Span
Console.WriteLine("=== stackalloc Span ===");
Span<int> span = stackalloc int[5];
span[0] = 10; span[1] = 20; span[2] = 30; span[3] = 40; span[4] = 50;
Console.WriteLine($"span: {string.Join(", ", span.ToArray())}");

// ۲. Slicing
Span<int> slice = span[1..4];
Console.WriteLine($"slice[1..4]: {string.Join(", ", slice.ToArray())}");

// ۳. Span از array
int[] arr = { 1, 2, 3, 4, 5 };
Span<int> arrSpan = arr;
arrSpan[0] = 99;
Console.WriteLine($"arr[0] after span change: {arr[0]}");

// ۴. ReadOnlySpan برای string
ReadOnlySpan<char> text = "hello world";
int spaceIndex = text.IndexOf(' ');
ReadOnlySpan<char> word = text[..spaceIndex];
Console.WriteLine($"First word: {word}");

// ۵. Span parsing
Console.WriteLine("\n=== Span parsing ===");
TryParseInt("12345", out int num);
Console.WriteLine($"Parsed: {num}");
TryParseInt("12a45", out int bad);
Console.WriteLine($"Invalid parse: {bad}");

// ۶. Memory<T> — async-safe
Console.WriteLine("\n=== Memory<T> ===");
Memory<byte> memory = new byte[10];
memory.Span[0] = 42;
memory.Span[1] = 100;
Console.WriteLine($"memory[0]={memory.Span[0]}, memory[1]={memory.Span[1]}");

// ۷. Span برای byte operations
Console.WriteLine("\n=== Byte span ===");
Span<byte> bytes = stackalloc byte[4];
bytes[0] = 0xDE; bytes[1] = 0xAD; bytes[2] = 0xBE; bytes[3] = 0xEF;
Console.WriteLine($"Bytes: {BitConverter.ToString(bytes.ToArray())}");

// ۸. string → Span<char>
ReadOnlySpan<char> chars = "test";
Span<char> charBuffer = stackalloc char[4];
chars.CopyTo(charBuffer);
Console.WriteLine($"Copied: {new string(charBuffer)}");

static bool TryParseInt(ReadOnlySpan<char> s, out int result)
{
    result = 0;
    if (s.IsEmpty) return false;
    foreach (char c in s)
    {
        if (c < '0' || c > '9') return false;
        result = result * 10 + (c - '0');
    }
    return true;
}
