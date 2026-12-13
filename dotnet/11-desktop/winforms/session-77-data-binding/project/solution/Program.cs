// پاسخ پروژهٔ جلسه ۷۷ — Employee Manager
namespace EmployeeApp;

static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new EmployeeForm());
    }
}

public class Employee : INotifyPropertyChanged
{
    private string _name = "";
    private string _department = "";
    private decimal _salary;

    public string Name { get => _name; set { _name = value; OnPropertyChanged(nameof(Name)); } }
    public string Department { get => _department; set { _department = value; OnPropertyChanged(nameof(Department)); } }
    public decimal Salary { get => _salary; set { _salary = value; OnPropertyChanged(nameof(Salary)); } }

    public event PropertyChangedEventHandler? PropertyChanged;
    protected void OnPropertyChanged(string name) => PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}

public class EmployeeForm : Form
{
    private readonly BindingList<Employee> _employees = new();
    private readonly DataGridView _grid = new() { Dock = DockStyle.Fill, AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill };

    public EmployeeForm()
    {
        Text = "Employee Manager";
        Width = 900; Height = 500;
        StartPosition = FormStartPosition.CenterScreen;

        _employees.Add(new Employee { Name = "Ali", Department = "IT", Salary = 5000 });
        _employees.Add(new Employee { Name = "Reza", Department = "HR", Salary = 4500 });

        _grid.DataSource = _employees;

        var panel = new Panel { Dock = DockStyle.Top, Height = 80 };
        var btnAdd = new Button { Text = "Add", Location = new Point(20, 20), Width = 80 };
        btnAdd.Click += (s, e) => _employees.Add(new Employee { Name = "New", Department = "", Salary = 0 });
        panel.Controls.Add(btnAdd);

        Controls.Add(_grid);
        Controls.Add(panel);
        _grid.BringToFront();
    }
}
