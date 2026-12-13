# جلسه ۱۰۸ — Minimal API

## اهداف یادگیری
- Minimal APIs در ASP.NET Core
- Route handlers با lambda
- Route parameters و query strings
- Typed results (Results.Ok, NotFound, etc.)
- Route groups
- Validation با Filter

## پیش‌نیازها
- جلسهٔ ۱۰۷

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Minimal API چیست؟

API endpoints بدون Controller classes — فقط `app.MapGet/Post/...`:

```csharp
app.MapGet("/api/todos", () => Results.Ok(todos));
```

## ۲. Basic Endpoints

```csharp
// GET all
app.MapGet("/api/todos", () => Results.Ok(todos));

// GET by id
app.MapGet("/api/todos/{id}", (int id) =>
    todos.FirstOrDefault(t => t.Id == id) is { } todo
        ? Results.Ok(todo)
        : Results.NotFound());

// POST
app.MapPost("/api/todos", (Todo todo) =>
{
    todos.Add(todo);
    return Results.Created($"/api/todos/{todo.Id}", todo);
});
```

## ۳. Route Parameters

```csharp
// {id} = route parameter
app.MapGet("/api/items/{id}", (int id) => ...);

// Query string
app.MapGet("/api/search", (string q, int page = 1) => ...);
// /api/search?q=test&page=2

// Optional parameters
app.MapGet("/api/items", (int? categoryId, string? sort) => ...);
```

## ۴. Typed Results

```csharp
return Results.Ok(data);           // 200
return Results.NotFound();         // 404
return Results.BadRequest();       // 400
return Results.Created(url, data); // 201
return Results.NoContent();        // 204
return Results.Unauthorized();     // 401
return Results.Forbid();           // 403
```

یا با `TypedResults` برای compile-time:

```csharp
return id > 0
    ? TypedResults.Ok(item)
    : TypedResults.BadRequest();
```

## ۵. Route Groups

```csharp
var api = app.MapGroup("/api/v1");
api.MapGet("/todos", ...);      // /api/v1/todos
api.MapGet("/users", ...);      // /api/v1/users

// With common config
var securedApi = api.MapGroup("").RequireAuthorization();
```

## ۶. Request/Response Binding

```csharp
// From body (POST/PUT)
app.MapPost("/api/items", (Item item) => ...);

// From route
app.MapGet("/api/items/{id}", (int id) => ...);

// From query
app.MapGet("/api/search", ([FromQuery] string q) => ...);

// From services
app.MapGet("/api/data", (MyService svc) => svc.GetData());
```

## ۷. Filters — Validation

```csharp
// Endpoint filter for validation
app.MapPost("/api/items", (Item item) =>
{
    if (string.IsNullOrEmpty(item.Name))
        return Results.BadRequest("Name is required");
    return Results.Created("/api/items", item);
}).AddEndpointFilter(async (context, next) =>
{
    // Custom validation logic
    var result = await next(context);
    return result;
});
```

## ۸. Minimal vs Controllers

| Feature | Minimal API | Controllers |
|---|---|---|
| Boilerplate | Minimal | More |
| Complex logic | Limited | Full |
| Filters | Endpoint filters | Action filters |
| Versioning | Manual | Built-in |
| Use case | Simple APIs | Complex APIs |

## ۹. Best Practices

- Minimal APIs برای simple CRUD
- Controllers برای complex business logic
- Route groups برای organization
- TypedResults برای type safety
- Validation با filters یا DataAnnotations
- OpenAPI با Swashbuckle

## ۱۰. پروژهٔ این جلسه

- Todo API با full CRUD
- Route groups
- Typed results
- Query parameters

## جمع‌بندی
- Minimal APIs = lightweight endpoints
- `app.MapGet/Post/Put/Delete` برای routes
- TypedResults برای responses
- Route groups برای organization
- جلسهٔ بعد: MVC
