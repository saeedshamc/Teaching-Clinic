// جلسه ۷۸ — Dialog و FileSystemWatcher
namespace Session78;

static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new DialogForm());
    }
}

public class DialogForm : Form
{
    private readonly Label _lblFile = new() { Text = "No file selected", Location = new Point(20, 20), AutoSize = true };
    private readonly Label _lblStatus = new() { Text = "Watcher: stopped", Location = new Point(20, 60), AutoSize = true };
    private readonly Button _btnOpen = new() { Text = "Open File", Location = new Point(20, 100), Width = 100 };
    private readonly Button _btnSave = new() { Text = "Save File", Location = new Point(130, 100), Width = 100 };
    private readonly Button _btnWatch = new() { Text = "Start Watcher", Location = new Point(240, 100), Width = 120 };
    private readonly TextBox _txtContent = new() { Multiline = true, ScrollBars = ScrollBars.Both, Dock = DockStyle.Fill, Location = new Point(20, 140), Height = 300 };

    private readonly OpenFileDialog _openDialog = new() { Filter = "Text files (*.txt)|*.txt|All files (*.*)|*.*" };
    private readonly SaveFileDialog _saveDialog = new() { Filter = "Text files (*.txt)|*.txt|All files (*.*)|*.*" };
    private FileSystemWatcher? _watcher;

    public DialogForm()
    {
        Text = "Dialog & Watcher Demo";
        Width = 600; Height = 500;
        StartPosition = FormStartPosition.CenterScreen;

        _btnOpen.Click += BtnOpen_Click;
        _btnSave.Click += BtnSave_Click;
        _btnWatch.Click += BtnWatch_Click;

        var topPanel = new Panel { Dock = DockStyle.Top, Height = 140 };
        topPanel.Controls.AddRange(new Control[] { _lblFile, _lblStatus, _btnOpen, _btnSave, _btnWatch });
        Controls.Add(_txtContent);
        Controls.Add(topPanel);
        _txtContent.BringToFront();
    }

    private void BtnOpen_Click(object? sender, EventArgs e)
    {
        if (_openDialog.ShowDialog() == DialogResult.OK)
        {
            _lblFile.Text = _openDialog.FileName;
            _txtContent.Text = File.ReadAllText(_openDialog.FileName);
        }
    }

    private void BtnSave_Click(object? sender, EventArgs e)
    {
        if (_saveDialog.ShowDialog() == DialogResult.OK)
        {
            File.WriteAllText(_saveDialog.FileName, _txtContent.Text);
            _lblFile.Text = _saveDialog.FileName;
        }
    }

    private void BtnWatch_Click(object? sender, EventArgs e)
    {
        if (_watcher == null)
        {
            var dir = Path.GetDirectoryName(_lblFile.Text);
            if (string.IsNullOrEmpty(dir)) { MessageBox.Show("Open a file first"); return; }

            _watcher = new FileSystemWatcher(dir)
            {
                Filter = "*.txt",
                NotifyFilter = NotifyFilters.LastWrite | NotifyFilters.FileName
            };
            _watcher.Changed += OnFileChanged;
            _watcher.Created += OnFileChanged;
            _watcher.EnableRaisingEvents = true;
            _lblStatus.Text = $"Watcher: watching {dir}";
            _btnWatch.Text = "Stop Watcher";
        }
        else
        {
            _watcher.Dispose();
            _watcher = null;
            _lblStatus.Text = "Watcher: stopped";
            _btnWatch.Text = "Start Watcher";
        }
    }

    private void OnFileChanged(object sender, FileSystemEventArgs e)
    {
        // Must invoke on UI thread
        if (InvokeRequired)
        {
            BeginInvoke(() => OnFileChanged(sender, e));
            return;
        }
        _lblStatus.Text = $"Watcher: {e.ChangeType} — {e.Name}";
        if (e.FullPath == _lblFile.Text && e.ChangeType == WatcherChangeTypes.Changed)
            _txtContent.Text = File.ReadAllText(e.FullPath);
    }
}
