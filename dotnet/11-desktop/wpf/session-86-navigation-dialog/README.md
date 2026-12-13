# جلسه ۸۶ — WPF Navigation و Dialog

## اهداف یادگیری
- Frame برای page navigation
- Page navigation با Navigate
- NavigationService
- Dialog windows (Window.ShowDialog)
- Modal vs Modeless

## پیش‌نیازها
- جلسهٔ ۸۵

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Frame Navigation

```xml
<Frame x:Name="MainFrame" NavigationUIVisibility="Hidden"/>
```

```csharp
// Navigate to page
MainFrame.Navigate(new HomePage());

// Navigate with parameter
MainFrame.Navigate(new DetailsPage { ItemId = 42 });
```

## ۲. Page Navigation

```xml
<!-- HomePage.xaml -->
<Page x:Class="MyApp.HomePage" Title="Home">
    <StackPanel>
        <Button Content="Go to Settings" Click="GoSettings"/>
    </StackPanel>
</Page>
```

```csharp
private void GoSettings(object sender, RoutedEventArgs e)
{
    NavigationService?.Navigate(new SettingsPage());
}
```

## ۳. NavigationService

```csharp
// Go back
NavigationService?.GoBack();

// Go forward
NavigationService?.GoForward();

// Navigate to URI
NavigationService?.Navigate(new Uri("Page2.xaml", UriKind.Relative));
```

## ۴. Navigation Events

```csharp
MainFrame.Navigated += (s, e) => UpdateUI();
MainFrame.Navigating += (s, e) => ValidateNavigation();
```

## ۵. Dialog Windows

```csharp
// Modal dialog — blocks until closed
var dialog = new SettingsWindow();
if (dialog.ShowDialog() == true)
{
    // User clicked OK
    var result = dialog.Result;
}

// Modeless — doesn't block
var window = new DetailsWindow();
window.Show();
```

## ۶. DialogResult

```csharp
// In dialog window
private void OkButton_Click(object sender, RoutedEventArgs e)
{
    DialogResult = true;
    Close();
}

private void CancelButton_Click(object sender, RoutedEventArgs e)
{
    DialogResult = false;
    Close();
}
```

## ۷. Passing Data Between Pages

```csharp
// Option 1: Constructor
var page = new DetailsPage(itemId: 42);
MainFrame.Navigate(page);

// Option 2: Properties
var page = new DetailsPage { ItemId = 42 };
MainFrame.Navigate(page);

// Option 3: NavigationService parameters
NavigationService?.Navigate(new DetailsPage(), 42);
```

## ۸. Best Practices

- Frame برای main navigation
- Page برای content views
- Dialog برای modal interactions
- `DialogResult` برای dialog communication
- NavigationService برای page-to-page navigation

## ۹. Example: Master-Detail

```csharp
// List page → navigate to detail with ID
private void Item_Click(object sender, RoutedEventArgs e)
{
    var item = (sender as FrameworkElement)?.DataContext as Item;
    NavigationService?.Navigate(new DetailPage(item.Id));
}
```

## ۱۰. Window vs Page

| Window | Page |
|---|---|
| Independent window | Content within Frame |
| Modal/modeless | Navigation-based |
| Own title bar | No title bar |
| Dialog or main window | Navigation content |

## جمع‌بندی
-
