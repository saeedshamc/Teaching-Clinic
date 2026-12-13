# پاسخ تمرین‌های جلسه ۸۳

1. Model-View-ViewModel — separation of concerns
2. `CanExecute`, `Execute`, `CanExecuteChanged`
3. `RelayCommand(Action execute, Func<bool>? canExecute)`
4. ViewModel با `ICommand` properties و `INotifyPropertyChanged`
5. `new RelayCommand(exec, () => _canDo)` + `RaiseCanExecuteChanged()`
6. `AddCommand`, `EditCommand`, `DeleteCommand` با parameters
