namespace Session103.Services;
public class CartItem
{
    public string Name { get; set; } = "";
    public decimal Price { get; set; }
    public int Quantity { get; set; } = 1;
}
public class CartState
{
    private readonly List<CartItem> _items = new();
    public IReadOnlyList<CartItem> Items => _items;
    public int ItemCount => _items.Sum(i => i.Quantity);
    public decimal Total => _items.Sum(i => i.Price * i.Quantity);
    public event Action? OnChange;
    public void AddItem(string name, decimal price)
    {
        var existing = _items.FirstOrDefault(i => i.Name == name);
        if (existing != null) existing.Quantity++;
        else _items.Add(new CartItem { Name = name, Price = price });
        OnChange?.Invoke();
    }
    public void RemoveItem(string name)
    {
        _items.RemoveAll(i => i.Name == name);
        OnChange?.Invoke();
    }
    public void Clear() { _items.Clear(); OnChange?.Invoke(); }
    public void Notify() => OnChange?.Invoke();
}
