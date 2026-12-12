// پاسخ پروژهٔ جلسه ۲۶
public class Patient
{
    public string Name { get; set; } = "";
    public int Ticket { get; set; }
}

public class ClinicQueue
{
    private readonly Queue<Patient> _queue = new();
    private int _nextTicket = 1;
    public void Enqueue(string name) => _queue.Enqueue(new Patient { Name = name, Ticket = _nextTicket++ });
    public Patient? Dequeue() => _queue.Count > 0 ? _queue.Dequeue() : null;
    public Patient? Peek() => _queue.Count > 0 ? _queue.Peek() : null;
    public int Count => _queue.Count;
}

var clinic = new ClinicQueue();
clinic.Enqueue("علی"); clinic.Enqueue("سارا"); clinic.Enqueue("رضا");
clinic.Enqueue("مریم"); clinic.Enqueue("کیان");
Console.WriteLine($"صف: {clinic.Count} نفر");
var seen = clinic.Dequeue();
Console.WriteLine($"ویزیت: {seen!.Name} (نوبت {seen.Ticket})");
Console.WriteLine($"بعدی: {clinic.Peek()!.Name}");
