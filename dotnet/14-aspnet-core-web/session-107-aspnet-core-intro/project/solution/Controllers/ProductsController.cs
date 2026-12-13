using Microsoft.AspNetCore.Mvc;
namespace IntroApi.Controllers;
[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private static readonly List<Product> _products = new()
    {
        new Product { Id = 1, Name = "Laptop", Price = 999.99m },
        new Product { Id = 2, Name = "Mouse", Price = 29.99m },
        new Product { Id = 3, Name = "Keyboard", Price = 79.99m },
    };
    [HttpGet] public IEnumerable<Product> Get() => _products;
    [HttpGet("{id}")] public ActionResult<Product> Get(int id)
        => _products.FirstOrDefault(p => p.Id == id) is { } p ? p : NotFound();
    [HttpPost] public ActionResult<Product> Post(Product product)
    {
        product.Id = _products.Max(p => p.Id) + 1;
        _products.Add(product);
        return CreatedAtAction(nameof(Get), new { id = product.Id }, product);
    }
}
public class Product { public int Id { get; set; } public string Name { get; set; } = ""; public decimal Price { get; set; } }
