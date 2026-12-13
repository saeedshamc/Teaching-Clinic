// پاسخ پروژهٔ جلسه ۷۴ — Calculator
namespace CalcApp;

static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new CalculatorForm());
    }
}

public class CalculatorForm : Form
{
    private readonly TextBox _display = new() { ReadOnly = true, Font = new Font("Segoe UI", 20), Dock = DockStyle.Top, Height = 50 };
    private string _current = "";
    private string _previous = "";
    private string _operation = "";

    public CalculatorForm()
    {
        Text = "Calculator";
        Width = 300; Height = 400;
        StartPosition = FormStartPosition.CenterScreen;
        Controls.Add(_display);

        var panel = new FlowLayoutPanel { Dock = DockStyle.Fill, FlowDirection = FlowDirection.TopDown };
        foreach (var (text, action) in new[]
        {
            ("7", "7"), ("8", "8"), ("9", "9"), ("/", "/"),
            ("4", "4"), ("5", "5"), ("6", "6"), ("*", "*"),
            ("1", "1"), ("2", "2"), ("3", "3"), ("-", "-"),
            ("0", "0"), ("C", "C"), ("=", "="), ("+", "+")
        })
        {
            var btn = new Button { Text = text, Width = 60, Height = 40, Font = new Font("Segoe UI", 14) };
            btn.Click += (s, e) => OnButton(text);
            panel.Controls.Add(btn);
        }
        Controls.Add(panel);
        _display.BringToFront();
    }

    private void OnButton(string key)
    {
        if (key == "C") { _current = ""; _previous = ""; _operation = ""; _display.Text = ""; return; }
        if (key == "=") { Calculate(); return; }
        if ("+-*/".Contains(key)) { _previous = _current; _operation = key; _current = ""; _display.Text += " " + key + " "; return; }
        _current += key;
        _display.Text = _previous + (_operation.Length > 0 ? " " + _operation + " " : "") + _current;
    }

    private void Calculate()
    {
        if (double.TryParse(_previous, out var a) && double.TryParse(_current, out var b))
        {
            var result = _operation switch
            {
                "+" => a + b, "-" => a - b, "*" => a * b, "/" => b != 0 ? a / b : 0, _ => 0
            };
            _display.Text = result.ToString();
            _current = result.ToString(); _previous = ""; _operation = "";
        }
    }
}
