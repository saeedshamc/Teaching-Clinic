# پاسخ تمرین‌های جلسه ۸۴

1. `dotnet add package CommunityToolkit.Mvvm`
2. Generates property with INPC from field
3. `[RelayCommand] private void Save() { ... }` → `SaveCommand`
4. ViewModel با `[ObservableProperty]` fields و `[RelayCommand]` methods
5. `[RelayCommand(CanExecute = nameof(CanSave))]`
6. `[RelayCommand] private async Task LoadAsync() { IsLoading = true; await ...; IsLoading = false; }`
