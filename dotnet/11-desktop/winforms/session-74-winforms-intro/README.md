# جلسه ۷۴ — WinForms مقدمه

## اهداف یادگیری
- WinForms چیست و چه زمانی استفاده می‌شود
- ساختار Program.cs با Application.Run
- Form، Control، Designer vs Code
- Message loop و STAThread

## پیش‌نیازها
- فاز ۵ کامل

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. WinForms چیست؟

- Windows Forms — desktop UI framework قدیمی ولی هنوز استفاده می‌شود
- Drag-and-drop designer در Visual Studio
- Event-driven programming
- فقط Windows

## ۲. ساختار Program.cs

```csharp
[STAThread]   // Single-Threaded Apartment — required for WinForms
static void Main()
{
    ApplicationConfiguration.Initialize();   // theme و defaults
    Application.Run(new MainForm());         // message loop شروع می‌شود
}
```

`Application.Run` یک message loop اجرا می‌کند — UI تا وقتی form بسته نشود زنده می‌ماند.

## ۳. Form و Control

```csharp
public class MainForm : Form
{
    public MainForm()
    {
        Text = "My App";           // title bar
        Width = 800; Height = 600; // size
        StartPosition = FormStartPosition.CenterScreen;

        var button = new Button
        {
            Text = "Click me",
            Location = new Point(50, 50),
            Size = new Size(120, 40)
        };
        Controls.Add(button);
    }
}
```

## ۴. Designer vs Code

| Approach | Advantage |
|---|---|
| Designer (.Designer.cs) | Visual drag-drop در VS |
| Code-only | Version control friendly، portable |

این دوره code-only را استفاده می‌کند تا بدون Visual Studio هم کار کند.

## ۵. Controls رایج

```csharp
new Label()          // متن
new Button()         // دکمه
new TextBox()        // ورودی متن
new CheckBox()       // چک‌باکس
new ComboBox()       // dropdown
new ListBox()        // لیست
new DataGridView()   // جدول
new MenuStrip()      // منو
new TabControl()     // تب
```

## ۶. Events

```csharp
button.Click += (sender, e) =>
    MessageBox.Show("Clicked!");

form.Load += (sender, e) => InitializeData();
form.FormClosing += (sender, e) => SaveData();
```

## ۷. Best Practices

- `ApplicationConfiguration.Initialize()` قبل از Run
- `[STAThread]` روی Main
- `using`/`Dispose` برای resources
- `Invoke`/`BeginInvoke` برای UI updates از background threads
- Async void فقط برای event handlers

## ۸. محدودیت‌ها

- فقط Windows
- UI روی UI thread — responsive نگه دارید
- XAML-based نیست — styling محدودتر از WPF

## جمع‌بندی
- WinForms = simple Windows desktop apps
- Application.Run + Form
- Event-driven با Controls
- جلسهٔ بعد: Controls و Events
