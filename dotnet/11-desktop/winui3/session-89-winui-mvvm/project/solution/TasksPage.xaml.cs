using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using Microsoft.UI.Xaml.Controls;
using System.Collections.ObjectModel;
namespace TaskApp;
public partial class TaskViewModel : ObservableObject
{
    [ObservableProperty] private string _newTaskTitle = "";
    public ObservableCollection<TaskItem> Tasks { get; } = new();
    public bool CanAdd => !string.IsNullOrWhiteSpace(NewTaskTitle);
    [RelayCommand(CanExecute = nameof(CanAdd))]
    private void Add()
    {
        Tasks.Add(new TaskItem { Title = NewTaskTitle });
        NewTaskTitle = "";
    }
    partial void OnNewTaskTitleChanged(string value) => AddCommand.NotifyCanExecuteChanged();
}
public class TaskItem { public string Title { get; set; } = ""; }
public sealed partial class TasksPage : Page
{
    public TasksPage() { InitializeComponent(); DataContext = new TaskViewModel(); }
}
