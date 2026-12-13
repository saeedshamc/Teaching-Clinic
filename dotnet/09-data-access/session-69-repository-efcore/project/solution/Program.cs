// پاسخ پروژهٔ جلسه ۶۹ — Task Management با Repository
using Microsoft.EntityFrameworkCore;

var options = new DbContextOptionsBuilder<TaskContext>()
    .UseInMemoryDatabase("tasks")
    .Options;

await using var db = new TaskContext(options);
var uow = new UnitOfWork(db);
var taskService = new TaskService(uow);

await taskService.CreateTaskAsync("Write report", TaskPriority.High, DateTime.Now.AddDays(7));
await taskService.CreateTaskAsync("Review code", TaskPriority.Medium, DateTime.Now.AddDays(3));
await taskService.CompleteTaskAsync(1);

var pending = await taskService.GetPendingTasksAsync();
Console.WriteLine($"Pending tasks: {pending.Count}");
foreach (var t in pending)
    Console.WriteLine($"  [{t.Priority}] {t.Title} — due {t.DueDate:yyyy-MM-dd}");

public interface IRepository<T> where T : class
{
    Task<T?> GetByIdAsync(int id);
    Task<List<T>> GetAllAsync();
    Task<T> AddAsync(T entity);
    Task UpdateAsync(T entity);
    Task DeleteAsync(int id);
}

public class Repository<T> : IRepository<T> where T : class
{
    protected readonly TaskContext _context;
    protected readonly DbSet<T> _dbSet;
    public Repository(TaskContext context) { _context = context; _dbSet = context.Set<T>(); }
    public async Task<T?> GetByIdAsync(int id) => await _dbSet.FindAsync(id);
    public async Task<List<T>> GetAllAsync() => await _dbSet.ToListAsync();
    public async Task<T> AddAsync(T entity) { await _dbSet.AddAsync(entity); return entity; }
    public async Task UpdateAsync(T entity) { _dbSet.Update(entity); }
    public async Task DeleteAsync(int id) { var e = await _dbSet.FindAsync(id); if (e != null) _dbSet.Remove(e); }
}

public class TaskRepository : Repository<TaskItem>
{
    public TaskRepository(TaskContext context) : base(context) { }
    public async Task<List<TaskItem>> GetPendingAsync() => await _dbSet.Where(t => !t.IsCompleted).OrderBy(t => t.DueDate).ToListAsync();
    public async Task<List<TaskItem>> GetOverdueAsync() => await _dbSet.Where(t => !t.IsCompleted && t.DueDate < DateTime.Now).ToListAsync();
}

public class UnitOfWork
{
    private readonly TaskContext _context;
    public UnitOfWork(TaskContext context) { _context = context; Tasks = new TaskRepository(context); }
    public TaskRepository Tasks { get; }
    public Task<int> SaveChangesAsync() => _context.SaveChangesAsync();
}

public class TaskService
{
    private readonly UnitOfWork _uow;
    public TaskService(UnitOfWork uow) => _uow = uow;
    public async Task<TaskItem> CreateTaskAsync(string title, TaskPriority priority, DateTime dueDate)
    {
        var task = new TaskItem { Title = title, Priority = priority, DueDate = dueDate };
        await _uow.Tasks.AddAsync(task);
        await _uow.SaveChangesAsync();
        return task;
    }
    public async Task CompleteTaskAsync(int id)
    {
        var task = await _uow.Tasks.GetByIdAsync(id);
        if (task != null) { task.IsCompleted = true; await _uow.SaveChangesAsync(); }
    }
    public Task<List<TaskItem>> GetPendingTasksAsync() => _uow.Tasks.GetPendingAsync();
}

public class TaskContext : DbContext
{
    public TaskContext(DbContextOptions<TaskContext> options) : base(options) { }
    public DbSet<TaskItem> Tasks => Set<TaskItem>();
}

public enum TaskPriority { Low, Medium, High }
public class TaskItem
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public TaskPriority Priority { get; set; }
    public DateTime DueDate { get; set; }
    public bool IsCompleted { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.Now;
}
