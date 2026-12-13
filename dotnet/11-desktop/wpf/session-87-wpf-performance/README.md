# جلسه ۸۷ — WPF Performance

## اهداف یادگیری
- Virtualization برای large lists
- Freezable objects
- Async operations
- Rendering optimization
- Memory management

## پیش‌نیازها
- جلسهٔ ۸۶

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Virtualization

```xml
<!-- ListBox and DataGrid virtualize by default -->
<ListBox ItemsSource="{Binding LargeList}"/>

<!-- For custom panels, use VirtualizingStackPanel -->
<ItemsControl ItemsSource="{Binding Items}">
    <ItemsControl.ItemsPanel>
        <ItemsPanelTemplate>
            <VirtualizingStackPanel/>
        </ItemsPanelTemplate>
    </ItemsControl.ItemsPanel>
</ItemsControl>
```

## ۲. Freezable Objects

```csharp
// Freezable — can be frozen for thread-safe access
var brush = new SolidColorBrush(Colors.Red);
brush.Freeze();   // now thread-safe, faster

// Frozen objects can't be modified
// brush.Color = Colors.Blue;  // ❌ InvalidOperationException
```

```xml
<!-- Freeze in XAML -->
<SolidColorBrush x:Key="MyBrush" Color="Red">
    <!-- Can't freeze in XAML directly -->
</SolidColorBrush>
```

## ۳. Async Operations

```csharp
// ✅ Good — async
private async void LoadData()
{
    var data = await Task.Run(() => GetDataFromDatabase());
    listBox.ItemsSource = data;
}

// ❌ Bad — blocks UI
private void LoadData()
{
    var data = GetDataFromDatabase();   // blocks UI thread
    listBox.ItemsSource = data;
}
```

## ۴. Rendering Optimization

```xml
<!-- Cache rendered content -->
<Border CacheMode="BitmapCache">
    <ComplexContent/>
</Border>

<!-- Use RenderOptions for bitmap scaling -->
<Image RenderOptions.BitmapScalingMode="HighQuality"/>
```

## ۵. Data Binding Performance

- `Mode=OneTime` برای static data
- `UpdateSourceTrigger=PropertyChanged` برای real-time
- Avoid deep binding paths
- Use `INotifyPropertyChanged` correctly

## ۶. Memory Management

- Dispose unmanaged resources
- Avoid memory leaks in event handlers
- Use `WeakReference` for long-lived objects
- Clear collections when no longer needed

## ۷. Common Performance Issues

| Issue | Cause | Fix |
|---|---|---|
| Slow list scrolling | No virtualization | Use VirtualizingStackPanel |
| UI freezes | Blocking calls | async/await |
| High memory | Event handler leaks | Unsubscribe events |
| Slow rendering | Complex visuals | Simplify or cache |

## ۸. Profiling

```csharp
// Use Visual Studio Diagnostic Tools
// Or simple timing:
var sw = Stopwatch.StartNew();
// operation
sw.Stop();
Debug.WriteLine($"Took {sw.ElapsedMilliseconds}ms");
```

## ۹. Best Practices

- Virtualize large lists
- Freeze static resources
- Async for I/O operations
- Profile before optimizing
- Keep UI thread free

## ۱۰. Checklist

- [ ] Large lists use virtualization
- [ ] Long operations are async
- [ ] Static resources are frozen
- [ ] Event handlers are unsubscribed
- [ ] Complex visuals are optimized
- [ ] Memory leaks are checked

## جمع‌بندی
- Virtualization برای large data
- Freezable برای thread-safe resources
- Async برای responsive UI
- **WPF بخش کامل شد** — جلسهٔ بعد: WinUI 3
