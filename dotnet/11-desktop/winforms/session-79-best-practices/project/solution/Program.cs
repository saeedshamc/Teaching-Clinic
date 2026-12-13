// پاسخ پروژهٔ جلسه ۷۹ — Production-Ready App
namespace ProdApp;

static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new MainForm());
    }
}

public class MainForm : Form
{
    private readonly Button _btnLoad = new() { Text = "Load", Location = new Point(20, 20), Width = 100 };
    private readonly Button _btnSave = new() { Text = "Save", Location = new Point(130, 20), Width = 100 };
    private readonly ProgressBar _progress = new() { Location = new Point(20, 60), Width = 300, Style = ProgressBarStyle.Marquee, Visible = false };
    private readonly TextBox _txtData = new() { Multiline = true, ScrollBars = ScrollBars.Vertical, Location = new Point(20, 100), Size = new Size(500, 300) };
    private readonly Label _lblStatus = new() { Text = "Ready", Location = new Point(20, 410), AutoSize = true };
    private bool _busy;

    public MainForm()
    {
        Text = "Production App";
        Width = 600; Height = 500;
        StartPosition = FormStartPosition.CenterScreen;
        _btnLoad.Click += BtnLoad_Click;
        _btnSave.Click += BtnSave_Click;
        Controls.AddRange(new Control[] { _btnLoad, _btnSave, _progress, _txtData, _lblStatus });
    }

    private async void BtnLoad_Click(object? sender, EventArgs e)
    {
        if (_busy) return;
        _busy = true;
        _btnLoad.Enabled = false;
        _progress.Visible = true;
        _lblStatus.Text = "Loading...";
        try
        {
            var data = await Task.Run(() => Enumerable.Range(1, 100).Select(i => $"Item {i}").ToList());
            _txtData.Lines = data.ToArray();
            _lblStatus.Text = $"Loaded {data.Count} items";
        }
        catch (Exception ex) { _lblStatus.Text = $"Error: {ex.Message}"; }
        finally { _busy = false; _btnLoad.Enabled = true; _progress.Visible = false; }
    }

    private void BtnSave_Click(object? sender, EventArgs e)
    {
        try { File.WriteAllText("data.txt", _txtData.Text); _lblStatus.Text = "Saved"; }
        catch (Exception ex) { _lblStatus.Text = $"Save failed: {ex.Message}"; }
    }
}
