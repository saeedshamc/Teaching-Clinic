// پاسخ پروژهٔ جلسه ۷۲ — gRPC Service
Console.WriteLine("=== gRPC Project Structure ===");
Console.WriteLine("Server/");
Console.WriteLine("  Protos/greeter.proto");
Console.WriteLine("  Services/GreeterService.cs");
Console.WriteLine("  Program.cs — AddGrpc + MapGrpcService");
Console.WriteLine("Client/");
Console.WriteLine("  Program.cs — GrpcChannel + GreeterClient");
Console.WriteLine("");
Console.WriteLine("Proto file:");
Console.WriteLine("service Greeter {");
Console.WriteLine("    rpc SayHello (HelloRequest) returns (HelloReply);");
Console.WriteLine("    rpc GetUsers (Empty) returns (stream UserReply);");
Console.WriteLine("}");
Console.WriteLine("message HelloRequest { string name = 1; }");
Console.WriteLine("message HelloReply { string message = 1; }");
Console.WriteLine("message UserReply { int id = 1; string name = 2; }");
