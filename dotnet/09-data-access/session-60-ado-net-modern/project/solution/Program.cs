// پاسخ پروژهٔ جلسه ۶۰ — Repository با ADO.NET
Console.WriteLine("=== UserRepository Pattern ===");
Console.WriteLine("class UserRepository {");
Console.WriteLine("  private readonly string _connStr;");
Console.WriteLine("  public async Task<List<User>> GetAllAsync() { ... }");
Console.WriteLine("  public async Task<User?> GetByIdAsync(int id) { ... }");
Console.WriteLine("  public async Task<int> CreateAsync(User u) { ... }");
Console.WriteLine("  public async Task UpdateAsync(User u) { ... }");
Console.WriteLine("  public async Task DeleteAsync(int id) { ... }");
Console.WriteLine("}");
Console.WriteLine("همه با await using و parameters");
