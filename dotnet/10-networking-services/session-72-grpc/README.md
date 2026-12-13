# جلسه ۷۲ — gRPC

## اهداف یادگیری
- gRPC چیست و چرا استفاده می‌شود
- Protocol Buffers (.proto)
- gRPC service تعریف و implementation
- Client و Server

## پیش‌نیازها
- جلسهٔ ۷۱

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. gRPC چیست؟

- RPC (Remote Procedure Call) framework
- HTTP/2 based — سریع و efficient
- Protocol Buffers برای serialization — سریع‌تر از JSON
- Strongly-typed contracts

## ۲. Proto File

```protobuf
// greeter.proto
syntax = "proto3";

service Greeter {
    rpc SayHello (HelloRequest) returns (HelloReply);
    rpc SayGoodbye (HelloRequest) returns (HelloReply);
}

message HelloRequest {
    string name = 1;
}

message HelloReply {
    string message = 1;
}
```

## ۳. Server Implementation

```csharp
public class GreeterService : Greeter.GreeterBase
{
    public override Task<HelloReply> SayHello(HelloRequest request, ServerCallContext context)
    {
        return Task.FromResult(new HelloReply
        {
            Message = $"Hello {request.Name}!"
        });
    }

    public override Task<HelloReply> SayGoodbye(HelloRequest request, ServerCallContext context)
    {
        return Task.FromResult(new HelloReply
        {
            Message = $"Goodbye {request.Name}!"
        });
    }
}
```

## ۴. Server Setup

```csharp
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddGrpc();
var app = builder.Build();
app.MapGrpcService<GreeterService>();
app.Run();
```

## ۵. Client

```csharp
using var channel = GrpcChannel.ForAddress("https://localhost:5001");
var client = new Greeter.GreeterClient(channel);

var reply = await client.SayHelloAsync(new HelloRequest { Name = "World" });
Console.WriteLine(reply.Message);
```

## ۶. Streaming

```protobuf
// Server streaming
rpc GetNumbers (NumberRequest) returns (stream NumberReply);

// Client streaming
rpc UploadNumbers (stream NumberRequest) returns (NumberReply);

// Bidirectional streaming
rpc Chat (stream ChatMessage) returns (stream ChatMessage);
```

## ۷. gRPC vs REST

| Feature | gRPC | REST |
|---|---|---|
| Protocol | HTTP/2 | HTTP/1.1 or HTTP/2 |
| Serialization | Protobuf | JSON/XML |
| Performance | Faster | Slower |
| Browser support | Limited | Full |
| Contract | .proto file | OpenAPI/Swagger |

## ۸. NuGet Packages

```bash
dotnet add package Grpc.AspNetCore
dotnet add package Grpc.Tools
dotnet add package Grpc.Net.Client
```

## ۹. Best Practices

- .proto files را version control کنید
- Error handling با gRPC status codes
- Deadline برای timeouts
- Interceptors برای logging/auth

## ۱۰. gRPC برای چه؟

- Microservices communication
- Internal APIs (service-to-service)
- High-performance scenarios
- Mobile/desktop apps (با gRPC-Web)

## جمع‌بندی
- gRPC = fast, typed, HTTP/2 RPC
- Protocol Buffers برای serialization
- برای microservices و internal APIs
- جلسهٔ بعد: Background Services
