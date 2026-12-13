// پاسخ پروژهٔ جلسه ۶۵ — Product Search
using Microsoft.EntityFrameworkCore;

public class ProductRepository
{
    private readonly ShopContext _db;
    public ProductRepository(ShopContext db) => _db = db;

    public async Task<List<ProductDto>> SearchAsync(string? name, decimal? minPrice, int page = 1, int size = 10)
    {
        var query = _db.Products.AsNoTracking().AsQueryable();
        if (!string.IsNullOrEmpty(name)) query = query.Where(p => p.Name.Contains(name));
        if (minPrice.HasValue) query = query.Where(p => p.Price >= minPrice);

        return await query
            .OrderBy(p => p.Name)
            .Skip((page - 1) * size)
            .Take(size)
            .Select(p => new ProductDto(p.Id, p.Name, p.Price, p.Category))
            .ToListAsync();
    }
}

public record ProductDto(int Id, string Name, decimal Price, string Category);
public class Product { public int Id { get; set; } public string Name { get; set; } = ""; public decimal Price { get; set; } public string Category { get; set; } = ""; }
public class ShopContext : DbContext
{
    public ShopContext(DbContextOptions<ShopContext> options) : base(options) { }
    public DbSet<Product> Products => Set<Product>();
}
