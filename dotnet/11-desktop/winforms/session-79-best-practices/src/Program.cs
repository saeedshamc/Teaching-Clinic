// جلسه ۷۹ — WinForms Best Practices
namespace Session79;

static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new BestPracticeForm());
    }
}

public class BestPracticeForm : Form
{
    private readonly Button _btnLoad = new() { Text = "Load Data", Location = new Point(20, 20), Width = 120 };
    private readonly Button _btnSave = new() { Text = "Save", Location = new Point(150, 20), Width = 100 };
    private readonly ProgressBar _progress = new() { Location = new Point(20, 60), Width = 300, Height = 20, Visible = false };
    private readonly Label _lblStatus = new() { Text = "Ready", Location = new Point(20, 90), AutoSize = true };
    private readonly TextBox _txtLog = new() { Multiline = true, ReadOnly = true, ScrollBars = ScrollBars.Vertical, Location = new Point(20, 120), Size = new Size(400, 200) };
    private bool _isLoading;

    public BestPracticeForm()
    {
        Text = "Best Practices Demo";
        Width = 500; Height = 400;
        StartPosition = FormStartPosition.CenterScreen;

        _btnLoad.Click += BtnLoad_Click;
        _btnSave.Click += BtnSave_Click;
        Controls.AddRange(new Control[] { _btnLoad, _btnSave, _progress, _lblStatus, _txtLog });
    }

    // ✅ Good: async event handler with cancellation
    private async void BtnLoad_Click(object? sender, EventArgs e)
    {
        if (_isLoading) return;
        _isLoading = true;
        _btnLoad.Enabled = false;   // prevent double-click
        _progress.Visible = true;
        _progress.Style = ProgressBarStyle.Marquee;
        _lblStatus.Text = "Loading...";

        try
        {
            // Simulate async work
            await Task.Delay(2000);
            Log("Data loaded successfully");
            _lblStatus.Text = "Loaded";
        }
        catch (Exception ex)
        {
            Log($"Error: {ex.Message}");
            _lblStatus.Text = "Error";
        }
        finally
        {
            _isLoading = false;
            _btnLoad.Enabled = true;
            _progress.Visible = false;
        }
    }

    private void BtnSave_Click(object? sender, EventArgs e)
    {
        try
        {
            File.WriteAllText("data.txt", _txtLog.Text);
            Log("Saved to data.txt");
        }
        catch (Exception ex)
        {
            Log($"Save error: {ex.Message}");
        }
    }

    private void Log(string message)
    {
        _txtLog.AppendText($"[{DateTime.Now:HH:mm:ss}] {message}{Environment.NewLine}");
    }
}
