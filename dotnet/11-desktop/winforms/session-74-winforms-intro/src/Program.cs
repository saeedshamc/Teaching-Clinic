// جلسه ۷۴ — WinForms Intro: Hello World
namespace Session74;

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
    public MainForm()
    {
        Text = "WinForms Hello";
        Width = 400;
        Height = 300;
        StartPosition = FormStartPosition.CenterScreen;

        var label = new Label
        {
            Text = "Hello WinForms!",
            Font = new Font("Segoe UI", 16, FontStyle.Bold),
            AutoSize = true,
            Location = new Point(50, 50)
        };
        Controls.Add(label);
    }
}
