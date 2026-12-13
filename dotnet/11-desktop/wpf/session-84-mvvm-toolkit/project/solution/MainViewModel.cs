using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using System.Collections.ObjectModel;

namespace ContactApp;

public partial class Contact : ObservableObject
{
    [ObservableProperty] private string _name = "";
    [ObservableProperty] private string _phone = "";
    [ObservableProperty] private string _email = "";
}

public partial class ContactViewModel : ObservableObject
{
    [ObservableProperty] private string _newName = "";
    [ObservableProperty] private string _newPhone = "";
    [ObservableProperty] private string _newEmail = "";
    [ObservableProperty] private bool _isLoading;

    public ObservableCollection<Contact> Contacts { get; } = new();

    public bool CanAdd => !string.IsNullOrWhiteSpace(NewName);

    [RelayCommand(CanExecute = nameof(CanAdd))]
    private void AddContact()
    {
        Contacts.Add(new Contact { Name = NewName, Phone = NewPhone, Email = NewEmail });
        NewName = ""; NewPhone = ""; NewEmail = "";
    }

    [RelayCommand]
    private async Task LoadContactsAsync()
    {
        IsLoading = true;
        await Task.Delay(500);   // simulate API call
        Contacts.Add(new Contact { Name = "Ali", Phone = "123", Email = "ali@test.com" });
        IsLoading = false;
    }

    partial void OnNewNameChanged(string value) => AddContactCommand.NotifyCanExecuteChanged();
}
