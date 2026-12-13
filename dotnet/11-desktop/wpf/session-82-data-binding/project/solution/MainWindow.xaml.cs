using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Windows;

namespace EmployeeApp;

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

public partial class MainWindow : Window
{
    private readonly ObservableCollection<Employee> _employees = new();

    public MainWindow()
    {
        InitializeComponent();
        _employees.Add(new Employee { Name = "Ali", Department = "IT", Salary = 5000 });
        _employees.Add(new Employee { Name = "Reza", Department = "HR", Salary = 4500 });
        grid.ItemsSource = _employees;
        DataContext = this;
    }

    public Employee? SelectedEmployee => grid.SelectedItem as Employee;

    private void BtnAdd_Click(object sender, RoutedEventArgs e)
    {
        _employees.Add(new Employee { Name = "New Employee", Department = "", Salary = 0 });
    }
}
