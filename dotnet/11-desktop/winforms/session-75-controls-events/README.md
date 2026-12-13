# جلسه ۷۵ — Controls و Events در WinForms

## اهداف یادگیری
- TextBox, Button, ComboBox, ListBox, DataGridView
- Event handling: Click, TextChanged, SelectedIndexChanged
- Validation و user input

## پیش‌نیازها
- جلسهٔ ۷۴

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. TextBox

```csharp
var txtName = new TextBox
{
    PlaceholderText = "Enter name",   // hint text
    Location = new Point(50, 50),
    Width = 200
};
txtName.TextChanged += (s, e) => ValidateInput();
```

## ۲. ComboBox

```csharp
var cmbCategory = new ComboBox
{
    DropDownStyle = ComboBoxStyle.DropDownList,
    Location = new Point(50, 90),
    Width = 200
};
cmbCategory.Items.AddRange(new object[] { "Electronics", "Books", "Clothing" });
cmbCategory.SelectedIndexChanged += (s, e) =>
    Console.WriteLine($"Selected: {cmbCategory.SelectedItem}");
```

## ۳. ListBox و CheckedListBox

```csharp
var lstItems = new ListBox { Location = new Point(50, 130), Width = 200, Height = 100 };
lstItems.Items.AddRange(new object[] { "Item1", "Item2", "Item3" });
lstItems.SelectedIndexChanged += (s, e) =>
{
    var selected = lstItems.SelectedItem?.ToString();
    Console.WriteLine($"Selected: {selected}");
};
```

## ۴. DataGridView

```csharp
var grid = new DataGridView
{
    Dock = DockStyle.Fill,
    AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill,
    ReadOnly = true
};
grid.Columns.Add("Id", "ID");
grid.Columns.Add("Name", "Name");
grid.Columns.Add("Age", "Age");
grid.Rows.Add(1, "Ali", 30);
grid.Rows.Add(2, "Reza", 25);
```

## ۵. Common Events

| Control | Event | Trigger |
|---|---|---|
| Button | Click | Button pressed |
| TextBox | TextChanged | Text modified |
| TextBox | KeyPress | Key pressed |
| ComboBox | SelectedIndexChanged | Selection changed |
| ListBox | SelectedIndexChanged | Selection changed |
| DataGridView | CellClick | Cell clicked |
| Form | Load | Form loaded |
| Form | FormClosing | Form closing |

## ۶. Validation

```csharp
private bool ValidateInput()
{
    if (string.IsNullOrWhiteSpace(txtName.Text))
    {
        MessageBox.Show("Name is required", "Error", MessageBoxButtons.OK, MessageBoxIcon.Warning);
        txtName.Focus();
        return false;
    }
    return true;
}
```

## ۷. ErrorProvider

```csharp
var errorProvider = new ErrorProvider();
errorProvider.SetError(txtName, "Name is required");
errorProvider.SetError(txtName, "");   // clear error
```

## ۸. Best Practices

- Validate user input before processing
- Use ErrorProvider برای inline errors
- Disable buttons during async operations
- `InvokeRequired`/`BeginInvoke` برای UI updates از threads

## جمع‌بندی
- Controls برای user input و display
- Events برای interaction
- Validation برای data integrity
- جلسهٔ بعد: Layout و Menu
