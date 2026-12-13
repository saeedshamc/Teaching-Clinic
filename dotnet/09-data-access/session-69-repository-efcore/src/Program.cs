// جلسه ۶۹ — Repository Pattern با EF Core
using Microsoft.EntityFrameworkCore;

var options = new DbContextOptionsBuilder<AppDbContext>()
    .UseInMemoryDatabase("repo")
    .Options;

await using var db = new AppDbContext(options);
await db.Database.EnsureCreatedAsync();

var uow = new UnitOfWork(db);
var userService = new UserService(uow);

// Create user with order — atomic
var user = await userService.CreateUserWithOrderAsync("Ali", 30, "Laptop", 1500m);
Console.WriteLine($"Created: {user.Name} with {user.Orders.Count} order(s)");

// Query
var users = await uow.Users.GetAllAsync();
Console.WriteLine($"Total users: {users.Count}");

// Specific repository method
var userWithOrders = await ((UserRepository)uow.Users).GetWithOrdersAsync(user.Id);
Console.WriteLine($"User orders: {userWithOrders?.Orders.Count}");

// Interfaces
public interface IRepository<T> where T : class
{
    Task<T?> GetByIdAsync(int id);
    Task<List<T>> GetAllAsync();
    Task<T> AddAsync(T entity);
    Task DeleteAsync(int id);
}

public interface IUnitOfWork
{
    IRepository<User> Users { get; }
    IRepository<Order> Orders { get; }
    Task<int> SaveChangesAsync();
}

public class Repository<T> : IRepository<T> where T : class
{
    protected readonly AppDbContext _context;
    protected readonly DbSet<T> _dbSet;

    public Repository(AppDbContext context)
    {
        _context = context;
        _dbSet = context.Set<T>();
    }

    public async Task<T?> GetByIdAsync(int id) => await _dbSet.FindAsync(id);
    public async Task<List<T>> GetAllAsync() => await _dbSet.ToListAsync();
    public async Task<T> AddAsync(T entity) { await _dbSet.AddAsync(entity); return entity; }
    public async Task DeleteAsync(int id) { var e = await _dbSet.FindAsync(id); if (e != null) _dbSet.Remove(e); }
}

public class UserRepository : Repository<User>, IUserRepository
{
    public UserRepository(AppDbContext context) : base(context) { }
    public async Task<User?> GetWithOrdersAsync(int id) =>
        await _dbSet.Include(u => u.Orders).FirstOrDefaultAsync(u => u.Id == id);
}

public interface IUserRepository : IRepository<User>
{
    Task<User?> GetWithOrdersAsync(int id);
}

public class UnitOfWork : IUnitOfWork
{
    private readonly AppDbContext _context;
    public UnitOfWork(AppDbContext context)
    {
        _context = context;
        Users = new UserRepository(context);
        Orders = new Repository<Order>(context);
    }
    public IRepository<User> Users { get; }
    public IRepository<Order> Orders { get; }
    public Task<int> SaveChangesAsync() => _context.SaveChangesAsync();
}

public class UserService
{
    private readonly IUnitOfWork _uow;
    public UserService(IUnitOfWork uow) => _uow = uow;

    public async Task<User> CreateUserWithOrderAsync(string name, int age, string product, decimal price)
    {
        var user = new User { Name = name, Age = age };
        var order = new Order { Product = product, Price = price, User = user };
        await _uow.Users.AddAsync(user);
        await _uow.Orders.AddAsync(order);
        await _uow.SaveChangesAsync();
        return user;
    }
}

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<User> Users => Set<User>();
    public DbSet<Order> Orders => Set<Order>();
}

public class User
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Age { get; set; }
    public List<Order> Orders { get; set; } = new();
}

public class Order
{
    public int Id { get; set; }
    public string Product { get; set; } = "";
    public decimal Price { get; set; }
    public int UserId { get; set; }
    public User User { get; set; } = null!;
}
