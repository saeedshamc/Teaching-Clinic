# جلسه ۷۶ — Layout و Menu در WinForms

## اهداف یادگیری
- Dock و Anchor برای layout
- FlowLayoutPanel و TableLayoutPanel
- SplitContainer
- MenuStrip و ToolStrip
- TabControl

## پیش‌نیازها
- جلسهٔ ۷۵

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Dock — چسباندن به لبه

```csharp
// Dock به لبه‌ها — fill باقی‌مانده
var topPanel = new Panel { Dock = DockStyle.Top, Height = 50 };
var bottomPanel = new Panel { Dock = DockStyle.Bottom, Height = 50 };
var leftPanel = new Panel { Dock = DockStyle.Left, Width = 200 };
var fillPanel = new Panel { Dock = DockStyle.Fill };

Controls.AddRange(new Control[] { topPanel, bottomPanel, leftPanel, fillPanel });
// ترتیب مهم است — last added takes remaining space
```

## ۲. Anchor — نسبت به لبه

```csharp
var btn = new Button
{
    Text = "Save",
    Anchor = AnchorStyles.Bottom | AnchorStyles.Right,   // پایین-راست
    Location = new Point(700, 500)
};
// با resize فرم، button به گوشه می‌چسبد
```

## ۳. FlowLayoutPanel

```csharp
var flow = new FlowLayoutPanel
{
    Dock = DockStyle.Top,
    FlowDirection = FlowDirection.LeftToRight,
    WrapContents = true
};
flow.Controls.Add(new Button { Text = "A" });
flow.Controls.Add(new Button { Text = "B" });
```

## ۴. TableLayoutPanel

```csharp
var table = new TableLayoutPanel { Dock = DockStyle.Fill, ColumnCount = 2, RowCount = 2 };
table.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 50));
table.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 50));
table.Controls.Add(new Label { Text = "Name" }, 0, 0);
table.Controls.Add(new TextBox(), 1, 0);
```

## ۵. SplitContainer

```csharp
var split = new SplitContainer
{
    Dock = DockStyle.Fill,
    Orientation = Orientation.Vertical   // یا Horizontal
};
split.Panel1.Controls.Add(new Label { Text = "Left", Dock = DockStyle.Fill });
split.Panel2.Controls.Add(new Label { Text = "Right", Dock = DockStyle.Fill });
```

## ۶. MenuStrip

```csharp
var menu = new MenuStrip();
var fileMenu = new ToolStripMenuItem("File");
fileMenu.DropDownItems.Add("New", null, (s, e) => NewFile());
fileMenu.DropDownItems.Add("Exit", null, (s, e) => Close());
menu.Items.Add(fileMenu);
MainMenuStrip = menu;
```

## ۷. TabControl

```csharp
var tabs = new TabControl { Dock = DockStyle.Fill };
var tab1 = new TabPage("Tab 1");
tab1.Controls.Add(new Label { Text = "Content 1", Dock = DockStyle.Fill });
tabs.TabPages.Add(tab1);
```

## ۸. Best Practices

- Dock برای fixed panels (top/bottom/left/right)
- Fill برای main content
- TableLayoutPanel برای forms با alignment
- Anchor برای responsive buttons

## جمع‌بندی
- Dock + Anchor برای layout
- Panels برای organization
- MenuStrip برای app menus
- TabControl برای multi-view
- جلسهٔ بعد: Data Binding
