// جلسه ۵۸ — MSBuild و Build Pipeline
Console.WriteLine("=== MSBuild Properties ===");
Console.WriteLine($"Assembly: {System.Reflection.Assembly.GetExecutingAssembly().GetName().Name}");
Console.WriteLine($"Version: {System.Reflection.Assembly.GetExecutingAssembly().GetName().Version}");
Console.WriteLine($"Target Framework: {System.Runtime.InteropServices.RuntimeInformation.FrameworkDescription}");

Console.WriteLine("\n=== Directory.Build.props ===");
Console.WriteLine("Shared properties for all projects in solution");
Console.WriteLine("Example: TargetFramework, Nullable, ImplicitUsings");

Console.WriteLine("\n=== MSBuild Targets ===");
Console.WriteLine("Build → Restore → Compile → CopyFilesToOutputDirectory");
