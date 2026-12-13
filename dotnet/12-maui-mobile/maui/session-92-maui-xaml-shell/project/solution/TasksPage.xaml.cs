using System.Collections.ObjectModel;
namespace NavApp;
public class TaskItem { public string Title { get; set; } = ""; }
public partial class TasksPage : ContentPage
{
    private readonly ObservableCollection<TaskItem> _tasks = new();
    public ObservableCollection<TaskItem> Tasks => _tasks;
    public TasksPage() { InitializeComponent(); BindingContext = this; }
    private void OnAdd(object sender, EventArgs e)
    {
        if (!string.IsNullOrWhiteSpace(txtTask.Text))
        {
            _tasks.Add(new TaskItem { Title = txtTask.Text });
            txtTask.Text = "";
        }
    }
}
