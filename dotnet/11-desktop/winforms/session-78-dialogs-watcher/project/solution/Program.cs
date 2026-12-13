// پاسخ پروژهٔ جلسه ۷۸ — Log File Monitor
namespace LogMonitor;

static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new LogMonitorForm());
    }
}

public class LogMonitorForm : Form
{
    private readonly TextBox _txtLog = new() { Multiline = true, ReadOnly = true, ScrollBars = ScrollBars.Vertical, Dock = DockStyle.Fill, Font = new Font("Consolas", 10) };
    private readonly Label _lblStatus = new() { Dock = DockStyle.Bottom, Height = 25, TextAlign = ContentAlignment.MiddleLeft };
    private readonly Button _btnBrowse = new() { Text = "Browse Folder", Dock = DockStyle.Top };
    private FileSystemWatcher? _watcher;

    public LogMonitorForm()
    {
        Text = "Log Monitor";
        Width = 800; Height = 500;
        StartPosition = FormStartPosition.CenterScreen;
        _btnBrowse.Click += BtnBrowse_Click;
        Controls.Add(_txtLog);
        Controls.Add(_lblStatus);
        Controls.Add(_btnBrowse);
        _txtLog.BringToFront();
    }

    private void BtnBrowse_Click(object? sender, EventArgs e)
    {
        using var dialog = new FolderBrowserDialog { Description = "Select log folder" };
        if (dialog.ShowDialog() == DialogResult.OK)
        {
            _watcher?.Dispose();
            _watcher = new FileSystemWatcher(dialog.SelectedPath) { Filter = "*.log", NotifyFilter = NotifyFilters.LastWrite | NotifyFilters.FileName };
            _watcher.Changed += OnLogChanged;
            _watcher.Created += OnLogChanged;
            _watcher.EnableRaisingEvents = true;
            _lblStatus.Text = $"Watching: {dialog.SelectedPath}";
        }
    }

    private void OnLogChanged(object sender, FileSystemEventArgs e)
    {
        if (InvokeRequired) { BeginInvoke(() => OnLogChanged(sender, e)); return; }
        try { _txtLog.Text = File.ReadAllText(e.FullPath); }
        catch { }
        _lblStatus.Text = $"Last update: {e.Name} at {DateTime.Now:HH:mm:ss}";
    }
}
