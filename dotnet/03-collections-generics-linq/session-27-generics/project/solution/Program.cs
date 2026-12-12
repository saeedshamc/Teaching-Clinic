// پاسخ پروژهٔ جلسه ۲۷
public interface IEntity { int Id { get; } string Name { get; set; } }
public interface IRepository<T> where T : class, IEntity
{
    void Add(T entity);
    T? Get(int id);
    IEnumerable<T> All();
    void Remove(int id);
}

public class InMemoryRepository<T> : IRepository<T> where T : class, IEntity
{
    private readonly Dictionary<int, T> _items = new();
    private int _nextId = 1;
    public void Add(T entity)
    {
        if (entity.Id == 0) SetId(entity, _nextId++);
        _items[entity.Id] = entity;
    }
    private static void SetId(T entity, int id)
    {
        // Id باید settable باشد — در اینجا با reflection یا interface جدا
        // برای سادگی: فرض می‌کنیم Id set است
        if (entity is IHasSettableId s) s.Id = id;
    }
    public T? Get(int id) => _items.TryGetValue(id, out var e) ? e : null;
    public IEnumerable<T> All() => _items.Values;
    public void Remove(int id) => _items.Remove(id);
}

public interface IHasSettableId { int Id { get; set; } }

public class Product : IEntity, IHasSettableId { public int Id { get; set; } public string Name { get; set; } = ""; public decimal Price { get; set; } }
public class Customer : IEntity, IHasSettableId { public int Id { get; set; } public string Name { get; set; } = ""; public string Email { get; set; } = ""; }

var products = new InMemoryRepository<Product>();
var customers = new InMemoryRepository<Customer>();
products.Add(new Product { Name = "Laptop", Price = 1000 });
products.Add(new Product { Name = "Mouse", Price = 25 });
customers.Add(new Customer { Name = "علی", Email = "a@b.com" });
Console.WriteLine($"Products: {string.Join(", ", products.All().Select(p => $"{p.Name}({p.Price:C})"))}");
Console.WriteLine($"Customers: {string.Join(", ", customers.All().Select(c => c.Name))}");
