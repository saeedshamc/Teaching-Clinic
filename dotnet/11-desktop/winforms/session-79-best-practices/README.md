# جلسه ۷۹ — WinForms Best Practices

## اهداف یادگیری
- Async event handlers
- UI thread management
- Resource disposal
- Error handling
- Performance tips

## پیش‌نیازها
- جلسهٔ ۷۸

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Async Event Handlers

```csharp
// ✅ Good — async void only for event handlers
private async void BtnLoad_Click(object? sender, EventArgs e)
{
    _btnLoad.Enabled = false;   // prevent double-click
    try
    {
        var data = await LoadDataAsync();
        _lblStatus.Text = $"Loaded {data.Count} items";
    }
    catch (Exception ex)
    {
        MessageBox.Show($"Error: {ex.Message}");
    }
    finally
    {
        _btnLoad.Enabled = true;
    }
}
```

## ۲. UI Thread Rules

- همهٔ UI updates روی UI thread
- Background work با `Task.Run`
- UI updates با `Invoke`/`BeginInvoke`

```csharp
// ❌ Wrong — UI update on background thread
Task.Run(() => _lblStatus.Text = "Done");

// ✅ Good — marshal to UI thread
await Task.Run(() => LoadData());
_lblStatus.Text = "Done";   // back on UI thread after await
```

## ۳. Resource Disposal

```csharp
// ✅ using برای IDisposable
using var stream = File.OpenRead(path);
using var reader = new StreamReader(stream);

// ✅ Dispose برای custom controls
protected override void Dispose(bool disposing)
{
    if (disposing) _timer?.Dispose();
    base.Dispose(disposing);
}
```

## ۴. Error Handling

```csharp
try
{
    // risky operation
}
catch (Exception ex)
{
    _logger.LogError(ex, "Operation failed");
    MessageBox.Show("An error occurred. Please try again.", "Error",
        MessageBoxButtons.OK, MessageBoxIcon.Error);
}
```

## 5. Performance

- `SuspendLayout`/`ResumeLayout` برای bulk updates
- `DoubleBuffered = true` برای flicker-free painting
- Virtual mode برای large DataGridView
- Avoid unnecessary `Refresh()` calls

```csharp
// Bulk add to grid
this.SuspendLayout();
grid.Rows.AddRange(rows);
this.ResumeLayout();

// Double buffering
public class MyControl : Control
{
    public MyControl() { DoubleBuffered = true; }
}
```

## ۶. Naming و Structure

- `_camelCase` برای private fields
- `PascalCase` برای public members
- `Async` suffix برای async methods
- Separate UI logic from business logic

## ۷. Common Mistakes

| Mistake | Fix |
|---|---|
| `Thread.Sleep` on UI thread | `await Task.Delay` |
| Not disposing resources | `using` statements |
| Direct UI access from threads | `Invoke`/`BeginInvoke` |
| Blocking async with `.Result` | `await` properly |
| Magic numbers | Constants or settings |

## ۸. Checklist

- [ ] Async event handlers with try/catch/finally
- [ ] Buttons disabled during operations
- [ ] Progress indicators for long tasks
- [ ] Proper resource disposal
- [ ] Thread-safe UI updates
- [ ] Meaningful error messages
- [ ] Logging for debugging

## جمع‌بندی
- Async/await برای responsive UI
- Dispose برای resources
- Invoke برای thread safety
- SuspendLayout برای performance
- **WinForms بخش کامل شد** — جلسهٔ بعد: WPF
