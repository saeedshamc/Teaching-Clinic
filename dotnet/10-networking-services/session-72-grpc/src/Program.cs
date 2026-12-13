// جلسه ۷۲ — gRPC (conceptual — نیاز به proto + server)
// این کد ساختار gRPC را نشان می‌دهد

Console.WriteLine("=== gRPC Structure ===");
Console.WriteLine("1. Define .proto file with service and messages");
Console.WriteLine("2. Implement service class inheriting from generated base");
Console.WriteLine("3. Map service in ASP.NET Core");
Console.WriteLine("4. Create client channel and call methods");

Console.WriteLine("\n=== Proto Definition ===");
Console.WriteLine("""
syntax = "proto3";
service Greeter {
    rpc SayHello (HelloRequest) returns (HelloReply);
}
message HelloRequest { string name = 1; }
message HelloReply { string message = 1; }
""");

Console.WriteLine("\n=== Server Implementation ===");
Console.WriteLine("public class GreeterService : Greeter.GreeterBase {");
Console.WriteLine("    public override Task<HelloReply> SayHello(HelloRequest request, ServerCallContext context) {");
Console.WriteLine("        return Task.FromResult(new HelloReply { Message = $\"Hello {request.Name}!\" });");
Console.WriteLine("    }");
Console.WriteLine("}");

Console.WriteLine("\n=== Client Usage ===");
Console.WriteLine("using var channel = GrpcChannel.ForAddress(\"https://localhost:5001\");");
Console.WriteLine("var client = new Greeter.GreeterClient(channel);");
Console.WriteLine("var reply = await client.SayHelloAsync(new HelloRequest { Name = \"World\" });");
