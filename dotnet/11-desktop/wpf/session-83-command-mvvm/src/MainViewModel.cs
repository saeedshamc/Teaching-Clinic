using System.ComponentModel;
using System.Windows.Input;

namespace Session83;

public class MainViewModel : INotifyPropertyChanged
{
    private int _counter;
    private string _inputText = "";

    public string Message => $"Counter: {_counter}";
    public string InputText
    {
        get => _inputText;
        set { _inputText = value; OnPropertyChanged(nameof(InputText)); }
    }

    public ICommand IncrementCommand { get; }
    public ICommand DecrementCommand { get; }

    public MainViewModel()
    {
        IncrementCommand = new RelayCommand(() => { _counter++; OnPropertyChanged(nameof(Message)); });
        DecrementCommand = new RelayCommand(() => { _counter--; OnPropertyChanged(nameof(Message)); });
    }

    public event PropertyChangedEventHandler? PropertyChanged;
    protected void OnPropertyChanged(string name) => PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}

public class RelayCommand : ICommand
{
    private readonly Action _execute;
    private readonly Func<bool>? _canExecute;

    public RelayCommand(Action execute, Func<bool>? canExecute = null)
    {
        _execute = execute;
        _canExecute = canExecute;
    }

    public bool CanExecute(object? parameter) => _canExecute?.Invoke() ?? true;
    public void Execute(object? parameter) => _execute();
    public event EventHandler? CanExecuteChanged;
    public void RaiseCanExecuteChanged() => CanExecuteChanged?.Invoke(this, EventArgs.Empty);
}
