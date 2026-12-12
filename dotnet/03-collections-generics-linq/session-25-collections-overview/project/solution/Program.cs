// پاسخ پروژهٔ جلسه ۲۵
public enum Priority { Low, Medium, High }

public class Task
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public Priority Priority { get; set; }
    public bool IsDone { get; set; }
}

public class TaskManager
{
    private readonly List<Task> _tasks = new();
    private readonly HashSet<int> _ids = new();
    private int _nextId = 1;

    public void Add(string title, Priority p)
    {
        var t = new Task { Id = _nextId++, Title = title, Priority = p };
        _tasks.Add(t); _ids.Add(t.Id);
    }
    public void Complete(int id) { var t = _tasks.FirstOrDefault(x => x.Id == id); if (t != null) t.IsDone = true; }
    public IEnumerable<Task> Pending() => _tasks.Where(t => !t.IsDone);
    public IEnumerable<Task> ByPriority(Priority p) => _tasks.Where(t => t.Priority == p && !t.IsDone);
    public void Report()
    {
        foreach (var p in Enum.GetValues<Priority>())
        {
            var tasks = ByPriority(p).ToList();
            Console.WriteLine($"{p}: {tasks.Count} — {string.Join(", ", tasks.Select(t => t.Title))}");
        }
    }
}

var mgr = new TaskManager();
mgr.Add("خرید", Priority.High);
mgr.Add("تماس", Priority.Medium);
mgr.Add("ورزش", Priority.Low);
mgr.Add("گزارش", Priority.High);
mgr.Complete(2);
mgr.Report();
