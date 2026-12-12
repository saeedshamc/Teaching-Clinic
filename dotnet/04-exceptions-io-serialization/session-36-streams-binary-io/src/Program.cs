// جلسه ۳۶ — Stream و Binary I/O

// ۱. MemoryStream
using var ms = new MemoryStream();
using (var writer = new StreamWriter(ms))
{
    writer.Write("Hello ");
    writer.WriteLine("World");
    writer.WriteLine("Line3");
}
ms.Position = 0;
using var reader = new StreamReader(ms);
Console.WriteLine($"MemoryStream:\n{reader.ReadToEnd()}");

// ۲. BinaryWriter/BinaryReader
var binPath = Path.Combine(Path.GetTempPath(), "data.bin");
using (var fs = new FileStream(binPath, FileMode.Create))
using (var bw = new BinaryWriter(fs))
{
    bw.Write(42);          // int
    bw.Write("سلام");      // string
    bw.Write(3.14159);     // double
    bw.Write(true);        // bool
    bw.Write(new byte[] { 1, 2, 3 });  // byte array
}

using (var fs = new FileStream(binPath, FileMode.Open))
using (var br = new BinaryReader(fs))
{
    Console.WriteLine($"Int: {br.ReadInt32()}");
    Console.WriteLine($"String: {br.ReadString()}");
    Console.WriteLine($"Double: {br.ReadDouble():F5}");
    Console.WriteLine($"Bool: {br.ReadBoolean()}");
    Console.WriteLine($"Bytes: {string.Join(",", br.ReadBytes(3))}");
}

// ۳. GZip compression
var textPath = Path.Combine(Path.GetTempPath(), "compress_test.txt");
var gzPath = Path.Combine(Path.GetTempPath(), "compress_test.gz");
File.WriteAllText(textPath, new string('x', 10000));

using (var input = File.OpenRead(textPath))
using (var output = File.Create(gzPath))
using (var gzip = new System.IO.Compression.GZipStream(output, System.IO.Compression.CompressionMode.Compress))
{
    input.CopyTo(gzip);
}

long origSize = new FileInfo(textPath).Length;
long gzSize = new FileInfo(gzPath).Length;
Console.WriteLine($"\nOriginal: {origSize} bytes → Compressed: {gzSize} bytes ({gzSize * 100 / origSize}%)");

// decompress
using (var gzInput = new System.IO.Compression.GZipStream(File.OpenRead(gzPath), System.IO.Compression.CompressionMode.Decompress))
using (var sr = new StreamReader(gzInput))
{
    var decompressed = sr.ReadToEnd();
    Console.WriteLine($"Decompressed length: {decompressed.Length} (matches: {decompressed.Length == origSize})");
}

File.Delete(binPath); File.Delete(textPath); File.Delete(gzPath);
