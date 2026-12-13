namespace Patterns130.Behavioral;

public interface IObserver
{
    void Update(int temperature);
}

public interface IObservable
{
    void Attach(IObserver observer);
    void Detach(IObserver observer);
    void Notify();
}

public class WeatherStation : IObservable
{
    private readonly List<IObserver> _observers = new();
    private int _temperature;

    public void Attach(IObserver observer) => _observers.Add(observer);
    public void Detach(IObserver observer) => _observers.Remove(observer);
    public void Notify()
    {
        foreach (var observer in _observers)
            observer.Update(_temperature);
    }

    public void SetTemperature(int temp)
    {
        _temperature = temp;
        Notify();
    }
}

public class PhoneDisplay : IObserver
{
    public void Update(int temperature) =>
        Console.WriteLine($"📱 Phone: Temperature is {temperature}°C");
}

public class TvDisplay : IObserver
{
    public void Update(int temperature) =>
        Console.WriteLine($"📺 TV: Temperature is {temperature}°C");
}
