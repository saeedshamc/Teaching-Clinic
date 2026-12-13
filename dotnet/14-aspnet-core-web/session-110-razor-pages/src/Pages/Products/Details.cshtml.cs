using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
namespace RazorPages110.Pages.Products;
public class DetailsModel : PageModel
{
    public Product Product { get; set; } = new();
    public IActionResult OnGet(int id)
    {
        var products = new List<Product>
        {
            new Product { Id = 1, Name = "Laptop", Price = 999.99m },
            new Product { Id = 2, Name = "Mouse", Price = 29.99m },
        };
        var product = products.FirstOrDefault(p => p.Id == id);
        if (product == null) return NotFound();
        Product = product;
        return Page();
    }
}
