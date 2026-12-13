using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
namespace RazorPagesApp.Pages.Products;
public class CreateModel : PageModel
{
    [BindProperty]
    public Product Product { get; set; } = new();
    public void OnGet() { }
    public IActionResult OnPost()
    {
        if (!ModelState.IsValid) return Page();
        // Save product
        return RedirectToPage("Index");
    }
}
