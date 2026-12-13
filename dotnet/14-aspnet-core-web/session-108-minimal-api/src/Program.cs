var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// In-memory store
var todos = new List<Todo>
{
    new Todo { Id = 1, Title = "Learn Minimal APIs", IsDone = false },
    new Todo { Id = 2, Title = "Build REST API", IsDone = true },
};

// GET all
app.MapGet("/api/todos", () => Results.Ok(todos));

// GET by id
app.MapGet("/api/todos/{id}", (int id) =>
    todos.FirstOrDefault(t => t.Id == id) is { } todo
        ? Results.Ok(todo)
        : Results.NotFound());

// POST create
app.MapPost("/api/todos", (Todo todo) =>
{
    todo.Id = todos.Max(t => t.Id) + 1;
    todos.Add(todo);
    return Results.Created($"/api/todos/{todo.Id}", todo);
});

// PUT update
app.MapPut("/api/todos/{id}", (int id, Todo updated) =>
{
    var todo = todos.FirstOrDefault(t => t.Id == id);
    if (todo == null) return Results.NotFound();
    todo.Title = updated.Title;
    todo.IsDone = updated.IsDone;
    return Results.Ok(todo);
});

// DELETE
app.MapDelete("/api/todos/{id}", (int id) =>
{
    var todo = todos.FirstOrDefault(t => t.Id == id);
    if (todo == null) return Results.NotFound();
    todos.Remove(todo);
    return Results.NoContent();
});

// Route groups
var api = app.MapGroup("/api/v1");
api.MapGet("/status", () => Results.Ok(new { status = "healthy", version = "1.0" }));

// Typed results
app.MapGet("/api/typed/{id}", (int id) =>
{
    IResult result = id > 0
        ? TypedResults.Ok(new { id, name = "Item" })
        : TypedResults.BadRequest();
    return result;
});

app.Run();

public class Todo
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public bool IsDone { get; set; }
}
