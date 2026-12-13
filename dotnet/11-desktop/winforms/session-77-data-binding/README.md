# جلسه ۷۷ — Data Binding در WinForms

## اهداف یادگیری
- BindingList<T> برای auto-refresh
- DataGridView.DataSource
- Two-way binding با controls
- INotifyPropertyChanged

## پیش‌نیازها
- جلسهٔ ۷۶

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. BindingList<T>

```csharp
// Observable collection — UI auto-updates when items added/removed
var people = new BindingList<Person>();
grid.DataSource = people;   // grid auto-refreshes

people.Add(new Person { Name = "Ali" });   // grid updates automatically
```

## ۲. DataGridView.DataSource

```csharp
var grid = new DataGridView { Dock = DockStyle.Fill };
grid.DataSource = people;   // auto-generates columns

// Hide columns
grid.Columns["Id"].Visible = false;
grid.Columns["Name"].HeaderText = "Full Name";
```

## ۳. Binding به Controls

```csharp
// Bind textbox to selected item property
_txtName.DataBindings.Add("Text", people, "Name");
// وقتی grid selection تغییر می‌کند، textbox update می‌شود
```

## ۴. INotifyPropertyChanged

```csharp
public class Person : INotifyPropertyChanged
{
    private string _name = "";
    public string Name
    {
        get => _name;
        set { _name = value; OnPropertyChanged(nameof(Name)); }
    }

    public event PropertyChangedEventHandler? PropertyChanged;
    protected void OnPropertyChanged(string name) =>
        PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}
```

## ۵. Two-way Binding

```csharp
// TextBox ↔ Person.Name
_txtName.DataBindings.Add("Text", person, "Name", true, DataSourceUpdateMode.OnPropertyChanged);
// وقتی textbox تغییر می‌کند، person.Name هم تغییر می‌کند
```

## ۶. BindingList vs List

| Type | UI Updates |
|---|---|
| `List<T>` | Manual refresh needed |
| `BindingList<T>` | Auto-refresh on add/remove |
| `ObservableCollection<T>` | Auto-refresh (WPF-style) |

## ۷. Best Practices

- `BindingList<T>` برای WinForms grids
- `DataSource` به‌جای manual row adding
- `INotifyPropertyChanged` برای property-level updates
- `DataSourceUpdateMode.OnPropertyChanged` برای real-time sync

## ۸. مثال کامل

```csharp
var people = new BindingList<Person>();
grid.DataSource = people;

_txtName.DataBindings.Add("Text", people, "Name");

people.Add(new Person { Name = "Ali", Age = 30 });
// grid auto-shows new person
// textbox auto-shows "Ali"
```

## جمع‌بندی
- BindingList برای auto-refresh
- DataSource برای grids
- DataBindings برای controls
- INotifyPropertyChanged برای property updates
- جلسهٔ بعد: Dialog و FileSystemWatcher
