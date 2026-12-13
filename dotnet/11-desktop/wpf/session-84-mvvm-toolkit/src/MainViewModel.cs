using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;

namespace Session84;

public partial class MainViewModel : ObservableObject
{
    [ObservableProperty]
    private int _counter;

    [ObservableProperty]
    private string _inputText = "";

    public string Message => $"Counter: {Counter}";

    [RelayCommand]
    private void Increment()
    {
        Counter++;
        OnPropertyChanged(nameof(Message));
    }

    [RelayCommand]
    private void Decrement()
    {
        Counter--;
        OnPropertyChanged(nameof(Message));
    }
}
