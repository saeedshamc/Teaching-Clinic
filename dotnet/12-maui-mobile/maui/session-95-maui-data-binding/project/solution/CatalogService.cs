namespace CatalogApp;
public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public decimal Price { get; set; }
    public string Category { get; set; } = "";
    public bool InStock { get; set; }
}
public class CatalogService
{
    public List<Product> GetProducts() => new()
    {
        new Product { Id = 1, Name = "Laptop Pro", Price = 1299.99m, Category = "Electronics", InStock = true },
        new Product { Id = 2, Name = "Wireless Mouse", Price = 24.99m, Category = "Electronics", InStock = true },
        new Product { Id = 3, Name = "Mechanical Keyboard", Price = 89.99m, Category = "Electronics", InStock = false },
        new Product { Id = 4, Name = "Notebook A5", Price = 12.99m, Category = "Office", InStock = true },
        new Product { Id = 5, Name = "Desk Lamp", Price = 34.99m, Category = "Office", InStock = true },
    };
}
