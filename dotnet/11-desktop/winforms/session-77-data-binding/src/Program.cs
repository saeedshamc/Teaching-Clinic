using System.ComponentModel;
// جلسه ۷۷ — Data Binding در WinForms
namespace Session77;

static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new BindingForm());
    }
}

public class Person
{
    public string Name { get; set; } = "";
    public int Age { get; set; }
    public string City { get; set; } = "";
}

public class BindingForm : Form
{
    private readonly BindingList<Person> _people = new();
    private readonly DataGridView _grid = new() { Dock = DockStyle.Fill, AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill };
    private readonly TextBox _txtName = new() { Location = new Point(20, 20), Width = 150, PlaceholderText = "Name" };
    private readonly TextBox _txtAge = new() { Location = new Point(180, 20), Width = 80, PlaceholderText = "Age" };
    private readonly TextBox _txtCity = new() { Location = new Point(270, 20), Width = 150, PlaceholderText = "City" };
    private readonly Button _btnAdd = new() { Text = "Add", Location = new Point(430, 18), Width = 80 };
    private readonly TextBox _txtNameDisplay = new() { Location = new Point(20, 60), Width = 200, ReadOnly = true };

    public BindingForm()
    {
        Text = "Data Binding Demo";
        Width = 700; Height = 450;
        StartPosition = FormStartPosition.CenterScreen;

        _people.Add(new Person { Name = "Ali", Age = 30, City = "Tehran" });
        _people.Add(new Person { Name = "Reza", Age = 25, City = "Shiraz" });

        // Bind grid to BindingList — auto updates
        _grid.DataSource = _people;

        // Bind text box to selected row
        _grid.CurrentCellChanged += (s, e) => UpdateDisplay();

        _btnAdd.Click += (s, e) =>
        {
            if (int.TryParse(_txtAge.Text, out var age))
            {
                _people.Add(new Person { Name = _txtName.Text, Age = age, City = _txtCity.Text });
                _txtName.Clear(); _txtAge.Clear(); _txtCity.Clear();
            }
        };

        var topPanel = new Panel { Dock = DockStyle.Top, Height = 100 };
        topPanel.Controls.AddRange(new Control[] { _txtName, _txtAge, _txtCity, _btnAdd, _txtNameDisplay });
        topPanel.Controls.Add(new Label { Text = "Selected:", Location = new Point(20, 60) });

        Controls.Add(_grid);
        Controls.Add(topPanel);
        _grid.BringToFront();
    }

    private void UpdateDisplay()
    {
        if (_grid.CurrentRow?.DataBoundItem is Person p)
            _txtNameDisplay.Text = $"{p.Name}, {p.Age}, {p.City}";
    }
}
