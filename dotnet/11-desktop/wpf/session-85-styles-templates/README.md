# جلسه ۸۵ — WPF Styles و Templates

## اهداف یادگیری
- Style برای reusable properties
- ControlTemplate برای custom controls
- DataTemplate برای data display
- Triggers برای conditional styling
- Resources hierarchy

## پیش‌نیازها
- جلسهٔ ۸۴

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Style

```xml
<Style TargetType="Button">
    <Setter Property="Background" Value="#2196F3"/>
    <Setter Property="Foreground" Value="White"/>
    <Setter Property="Padding" Value="15,8"/>
</Style>
```

## ۲. Style با Key

```xml
<Style x:Key="PrimaryButton" TargetType="Button" BasedOn="{StaticResource {x:Type Button}}">
    <Setter Property="Background" Value="#4CAF50"/>
</Style>

<Button Style="{StaticResource PrimaryButton}" Content="Save"/>
```

## ۳. Triggers

```xml
<Style TargetType="Button">
    <Style.Triggers>
        <Trigger Property="IsMouseOver" Value="True">
            <Setter Property="Background" Value="#1976D2"/>
        </Trigger>
        <Trigger Property="IsEnabled" Value="False">
            <Setter Property="Background" Value="#BDBDBD"/>
        </Trigger>
    </Style.Triggers>
</Style>
```

## ۴. DataTemplate

```xml
<ItemsControl ItemsSource="{Binding People}">
    <ItemsControl.ItemTemplate>
        <DataTemplate>
            <Border Background="LightBlue" Padding="10" Margin="5">
                <StackPanel>
                    <TextBlock Text="{Binding Name}" FontWeight="Bold"/>
                    <TextBlock Text="{Binding Age}"/>
                </StackPanel>
            </Border>
        </DataTemplate>
    </ItemsControl.ItemTemplate>
</ItemsControl>
```

## ۵. ControlTemplate

```xml
<Style TargetType="Button">
    <Setter Property="Template">
        <Setter.Value>
            <ControlTemplate TargetType="Button">
                <Border Background="{TemplateBinding Background}" CornerRadius="5" Padding="10">
                    <ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/>
                </Border>
            </ControlTemplate>
        </Setter.Value>
    </Setter>
</Style>
```

## ۶. Resources Hierarchy

```xml
<!-- Application level — همه‌جا -->
<Application.Resources>
    <Style TargetType="Button">...</Style>
</Application.Resources>

<!-- Window level -->
<Window.Resources>
    <Style x:Key="LocalStyle" TargetType="TextBlock">...</Style>
</Window.Resources>

<!-- Element level -->
<Button>
    <Button.Resources>
        <Style TargetType="TextBlock">...</Style>
    </Button.Resources>
</Button>
```

## ۷. DynamicResource vs StaticResource

```xml
<!-- StaticResource — evaluated once -->
<TextBlock Style="{StaticResource MyStyle}"/>

<!-- DynamicResource — updates if resource changes -->
<TextBlock Style="{DynamicResource MyStyle}"/>
```

## ۸. Best Practices

- Application.Resources برای global styles
- x:Key برای named styles
- BasedOn برای style inheritance
- Triggers برای state-based styling
- DataTemplate برای data display

## ۹. Example: Card Style

```xml
<Style x:Key="Card" TargetType="Border">
    <Setter Property="Background" Value="White"/>
    <Setter Property="CornerRadius" Value="8"/>
    <Setter Property="Padding" Value="15"/>
    <Setter Property="Margin" Value="10"/>
    <Setter Property="Effect">
        <Setter.Value>
            <DropShadowEffect BlurRadius="10" ShadowDepth="2" Opacity="0.3"/>
        </Setter.Value>
    </Setter>
</Style>
```

## ۱۰. Themes

- Light/Dark themes با resource dictionaries
- `ThemeDictionaries` برای automatic switching

## جمع‌بندی
- Style برای reusable properties
- Template برای custom controls
- Resources hierarchy
- Triggers برای conditional styling
- جلسهٔ بعد: Navigation و Dialog
