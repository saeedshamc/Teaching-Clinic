namespace Session95;
public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public decimal Price { get; set; }
    public string Category { get; set; } = "";
}
public class ProductService
{
    public List<Product> GetProducts() => new()
    {
        new Product { Id = 1, Name = "Laptop", Price = 999.99m, Category = "Electronics" },
        new Product { Id = 2, Name = "Mouse", Price = 29.99m, Category = "Electronics" },
        new Product { Id = 3, Name = "Notebook", Price = 9.99m, Category = "Office" },
        new Product { Id = 4, Name = "Pen", Price = 2.99m, Category = "Office" },
    };
}
