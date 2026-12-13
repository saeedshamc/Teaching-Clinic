using Microsoft.AspNetCore.Mvc.RazorPages;
namespace RazorPages110.Pages;
public class IndexModel : PageModel
{
    public string Message { get; set; } = "Hello from Razor Pages!";
    public void OnGet() { }
}
