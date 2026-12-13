using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Windows;

namespace Session82;

public class Person : INotifyPropertyChanged
{
    private string _name = "";
    private int _age;
    private string _city = "";

    public string Name { get => _name; set { _name = value; OnPropertyChanged(nameof(Name)); } }
    public int Age { get => _age; set { _age = value; OnPropertyChanged(nameof(Age)); } }
    public string City { get => _city; set { _city = value; OnPropertyChanged(nameof(City)); } }

    public event PropertyChangedEventHandler? PropertyChanged;
    protected void OnPropertyChanged(string name) => PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}

public partial class MainWindow : Window
{
    private readonly ObservableCollection<Person> _people = new();

    public MainWindow()
    {
        InitializeComponent();
        _people.Add(new Person { Name = "Ali", Age = 30, City = "Tehran" });
        _people.Add(new Person { Name = "Reza", Age = 25, City = "Shiraz" });
        lstPeople.ItemsSource = _people;
        lstPeople.SelectedIndex = 0;
    }

    private void BtnAdd_Click(object sender, RoutedEventArgs e)
    {
        _people.Add(new Person { Name = txtName.Text, Age = 0, City = "" });
        txtName.Clear();
    }
}
