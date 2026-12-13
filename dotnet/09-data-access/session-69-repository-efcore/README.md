# جلسه ۶۹ — Repository Pattern با EF Core

## اهداف یادگیری
- Repository pattern چیست
- Generic repository
- Unit of Work
- آیا repository لازم است؟ (مباحثه)

## پیش‌نیازها
- جلسهٔ ۶۸

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Repository Pattern

```csharp
// Abstract data access — business logic از EF Core جدا می‌شود
public interface IRepository<T> where T : class
{
    Task<T?> GetByIdAsync(int id);
    Task<List<T>> GetAllAsync();
    Task<T> AddAsync(T entity);
    Task UpdateAsync(T entity);
    Task DeleteAsync(int id);
    Task<bool> ExistsAsync(int id);
}
```

## ۲. Generic Repository Implementation

```csharp
public class Repository<T> : IRepository<T> where T : class
{
    private readonly AppDbContext _context;
    private readonly DbSet<T> _dbSet;

    public Repository(AppDbContext context)
    {
        _context = context;
        _dbSet = context.Set<T>();
    }

    public async Task<T?> GetByIdAsync(int id) =>
        await _dbSet.FindAsync(id);

    public async Task<List<T>> GetAllAsync() =>
        await _dbSet.ToListAsync();

    public async Task<T> AddAsync(T entity)
    {
        await _dbSet.AddAsync(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task UpdateAsync(T entity)
    {
        _dbSet.Update(entity);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(int id)
    {
        var entity = await _dbSet.FindAsync(id);
        if (entity != null)
        {
            _dbSet.Remove(entity);
            await _context.SaveChangesAsync();
        }
    }

    public async Task<bool> ExistsAsync(int id) =>
        await _dbSet.FindAsync(id) != null;
}
```

## ۳. Unit of Work

```csharp
public interface IUnitOfWork
{
    IRepository<User> Users { get; }
    IRepository<Order> Orders { get; }
    Task<int> SaveChangesAsync();
}

public class UnitOfWork : IUnitOfWork
{
    private readonly AppDbContext _context;

    public UnitOfWork(AppDbContext context)
    {
        _context = context;
        Users = new Repository<User>(context);
        Orders = new Repository<Order>(context);
    }

    public IRepository<User> Users { get; }
    public IRepository<Order> Orders { get; }

    public Task<int> SaveChangesAsync() => _context.SaveChangesAsync();
}
```

## ۴. استفاده در Business Logic

```csharp
public class UserService
{
    private readonly IUnitOfWork _uow;

    public UserService(IUnitOfWork uow) => _uow = uow;

    public async Task<User> CreateUserAsync(string name, int age)
    {
        var user = new User { Name = name, Age = age };
        await _uow.Users.AddAsync(user);
        await _uow.SaveChangesAsync();
        return user;
    }
}
```

## ۵. آیا Repository لازم است؟

**مزایا:**
- تست آسان — mock repository
- decoupling از EF Core
- business logic تمیزتر

**معایب:**
- abstraction اضافی
- EF Core خودش repository pattern دارد
- برای simple CRUD overkill است

**Verdict:** برای complex domain یا وقتی تست acceptance مهم است — مفید. برای simple CRUD — EF Core مستقیم کافی است.

## ۶. Alternatives

- **EF Core directly** — simple, pragmatic
- **Repository + UoW** — clean architecture
- **CQRS + MediatR** — command/query separation (جلسهٔ بعد در architecture)

## ۷. Best Practices

- Interface برای testability
- Generic repository برای reuse
- Specific repository برای complex queries
- Unit of Work برای transactions

## جمع‌بندی
- Repository = abstraction over data access
- Generic + specific repositories
- Unit of Work برای transactions
- جلسهٔ بعد: Networking — HttpClient
