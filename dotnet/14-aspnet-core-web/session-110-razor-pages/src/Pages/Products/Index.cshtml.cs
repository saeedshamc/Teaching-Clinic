using Microsoft.AspNetCore.Mvc.RazorPages;
namespace RazorPages110.Pages.Products;
public class IndexModel : PageModel
{
    public List<Product> Products { get; set; } = new();
    public void OnGet()
    {
        Products = new List<Product>
        {
            new Product { Id = 1, Name = "Laptop", Price = 999.99m },
            new Product { Id = 2, Name = "Mouse", Price = 29.99m },
            new Product { Id = 3, Name = "Keyboard", Price = 79.99m },
        };
    }
}
public class Product { public int Id { get; set; } public string Name { get; set; } = ""; public decimal Price { get; set; } }
