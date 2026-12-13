using Microsoft.EntityFrameworkCore;
using OrderApi127.Models;

namespace OrderApi127.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Order> Orders => Set<Order>();
}
