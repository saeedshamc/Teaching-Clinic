# جلسه ۷۸ — Dialog و FileSystemWatcher

## اهداف یادگیری
- OpenFileDialog و SaveFileDialog
- FolderBrowserDialog
- FileSystemWatcher برای file monitoring
- Thread-safe UI updates با Invoke

## پیش‌نیازها
- جلسهٔ ۷۷

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. OpenFileDialog

```csharp
var openDialog = new OpenFileDialog
{
    Filter = "Text files (*.txt)|*.txt|All files (*.*)|*.*",
    Title = "Select a file",
    CheckFileExists = true,
    Multiselect = false
};

if (openDialog.ShowDialog() == DialogResult.OK)
{
    var path = openDialog.FileName;
    var content = File.ReadAllText(path);
}
```

## ۲. SaveFileDialog

```csharp
var saveDialog = new SaveFileDialog
{
    Filter = "Text files (*.txt)|*.txt",
    DefaultExt = "txt",
    AddExtension = true
};

if (saveDialog.ShowDialog() == DialogResult.OK)
    File.WriteAllText(saveDialog.FileName, content);
```

## ۳. FolderBrowserDialog

```csharp
var folderDialog = new FolderBrowserDialog
{
    Description = "Select folder",
    ShowNewFolderButton = true
};

if (folderDialog.ShowDialog() == DialogResult.OK)
    var path = folderDialog.SelectedPath;
```

## ۴. FileSystemWatcher

```csharp
var watcher = new FileSystemWatcher(path)
{
    Filter = "*.txt",
    NotifyFilter = NotifyFilters.LastWrite | NotifyFilters.FileName | NotifyFilters.Size
};

watcher.Changed += OnChanged;
watcher.Created += OnChanged;
watcher.Deleted += OnChanged;
watcher.Renamed += OnRenamed;
watcher.EnableRaisingEvents = true;
```

## ۵. Thread Safety — Invoke

```csharp
private void OnChanged(object sender, FileSystemEventArgs e)
{
    // FileSystemWatcher fires on background thread
    if (InvokeRequired)
    {
        BeginInvoke(() => OnChanged(sender, e));
        return;
    }
    // Safe to update UI here
    _lblStatus.Text = $"File changed: {e.Name}";
}
```

## ۶. Common Events

| Event | When |
|---|---|
| `Changed` | File modified |
| `Created` | File created |
| `Deleted` | File deleted |
| `Renamed` | File renamed |

## ۷. Best Practices

- `using`/`Dispose` برای watcher
- `InvokeRequired` check قبل از UI updates
- Filter برای specific file types
- Debounce برای rapid changes

## ۸. NotifyFilters

```csharp
NotifyFilters.FileName      // name changes
NotifyFilters.DirectoryName // folder changes
NotifyFilters.LastWrite     // content changes
NotifyFilters.Size          // size changes
NotifyFilters.CreationTime  // creation time
NotifyFilters.LastAccess    // access time
```

## جمع‌بندی
- Dialogs برای user file selection
- FileSystemWatcher برای monitoring
- Invoke برای thread-safe UI
- جلسهٔ بعد: WinForms Best Practices
