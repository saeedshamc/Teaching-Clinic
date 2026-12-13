# جلسه ۹۳ — Layout و کنترل‌ها در MAUI

## اهداف یادگیری
- Layoutهای MAUI: StackLayout، Grid، AbsoluteLayout، FlexLayout
- کنترل‌های اصلی: Entry، Editor، Picker، Slider، Switch، CheckBox، CollectionView
- Margin vs Padding
- HorizontalOptions/VerticalOptions

## پیش‌نیازها
- جلسهٔ ۹۲

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Layoutها

### StackLayout
```xml
<VerticalStackLayout Spacing="10" Padding="15">
    <Label Text="Item 1"/>
    <Label Text="Item 2"/>
</VerticalStackLayout>
```

### Grid
```xml
<Grid>
    <Grid.ColumnDefinitions>
        <ColumnDefinition Width="*"/>
        <ColumnDefinition Width="2*"/>
    </Grid.ColumnDefinitions>
    <Border Grid.Column="0" BackgroundColor="Red"/>
    <Border Grid.Column="1" BackgroundColor="Blue"/>
</Grid>
```

### AbsoluteLayout
```xml
<AbsoluteLayout>
    <BoxView Color="Red" WidthRequest="40" HeightRequest="40"
             AbsoluteLayout.LayoutBounds="10,10,40,40"/>
</AbsoluteLayout>
```

### FlexLayout
```xml
<FlexLayout Wrap="Wrap" Direction="Row" JustifyContent="SpaceBetween">
    <Label Text="A"/><Label Text="B"/><Label Text="C"/>
</FlexLayout>
```

## ۲. کنترل‌های ورودی

| Control | کاربرد |
|---|---|
| `Entry` | متن تک‌خطی |
| `Editor` | متن چندخطی |
| `Picker` | انتخاب از لیست |
| `Slider` | مقدار عددی |
| `Switch` | روشن/خاموش |
| `CheckBox` | تیک |
| `DatePicker` | تاریخ |
| `TimePicker` | ساعت |

## ۳. Event Handlerها

```xml
<Entry TextChanged="OnTextChanged"/>
<Slider ValueChanged="OnSliderChanged"/>
<Picker SelectedIndexChanged="OnPickerChanged"/>
```

```csharp
private void OnSliderChanged(object? sender, ValueChangedEventArgs e)
    => lblValue.Text = e.NewValue.ToString();
```

## ۴. CollectionView — لیست‌ها

```xml
<CollectionView ItemsSource="{Binding Items}">
    <CollectionView.ItemTemplate>
        <DataTemplate>
            <Label Text="{Binding Name}"/>
        </DataTemplate>
    </CollectionView.ItemTemplate>
</CollectionView>
```

## ۵. Margin vs Padding

- `Margin` = فاصلهٔ بیرونی element
- `Padding` = فاصلهٔ داخلی (داخل border/background)

## ۶. Options

```xml
<Label HorizontalOptions="Center" VerticalOptions="Center"/>
<Label HorizontalOptions="Fill" VerticalOptions="End"/>
```

مقادیر: Start, End, Center, Fill

## ۷. Best Practices

- Grid برای layoutهای پیچیده
- StackLayout برای فرم‌های ساده
- CollectionView به‌جای ListView (جدیدتر و performant)
- Margin برای spacing بین elements
- Padding برای spacing داخل container

## جمع‌بندی
- ۴ layout اصلی: Stack, Grid, Absolute, Flex
- کنترل‌های input متنوع
- Event-based و Binding-based
- جلسهٔ بعد: Navigation پیشرفته
