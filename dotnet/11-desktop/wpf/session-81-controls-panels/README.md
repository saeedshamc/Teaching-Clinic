# جلسه ۸۱ — WPF Controls و Panels

## اهداف یادگیری
- TextBox, Button, ComboBox, ListBox, DataGrid
- Panels: Grid, StackPanel, Canvas, DockPanel, WrapPanel
- ContentControl و ItemsControl

## پیش‌نیازها
- جلسهٔ ۸۰

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Basic Controls

```xml
<StackPanel>
    <TextBox x:Name="txtName" Width="200"/>
    <ComboBox x:Name="cmbCategory" Width="200" Margin="0,5">
        <ComboBoxItem Content="Electronics"/>
        <ComboBoxItem Content="Books"/>
    </ComboBox>
    <Button Content="Add" Width="100" Margin="0,10" Click="BtnAdd_Click"/>
    <ListBox x:Name="lstItems" Width="200" Height="150"/>
</StackPanel>
```

## ۲. DataGrid

```xml
<DataGrid x:Name="grid" AutoGenerateColumns="False" CanUserAddRows="False">
    <DataGrid.Columns>
        <DataGridTextColumn Header="Name" Binding="{Binding Name}"/>
        <DataGridTextColumn Header="Age" Binding="{Binding Age}"/>
        <DataGridTextColumn Header="City" Binding="{Binding City}"/>
    </DataGrid.Columns>
</DataGrid>
```

## ۳. Panels

### Grid — rows/columns
```xml
<Grid>
    <Grid.RowDefinitions>
        <RowDefinition Height="Auto"/>
        <RowDefinition Height="*"/>
        <RowDefinition Height="Auto"/>
    </Grid.RowDefinitions>
    <TextBlock Text="Header" Grid.Row="0"/>
    <Button Content="Body" Grid.Row="1"/>
    <TextBlock Text="Footer" Grid.Row="2"/>
</Grid>
```

### StackPanel — sequential
```xml
<StackPanel Orientation="Horizontal">
    <Button Content="A"/>
    <Button Content="B"/>
</StackPanel>
```

### DockPanel — docking
```xml
<DockPanel>
    <Button Content="Top" DockPanel.Dock="Top"/>
    <Button Content="Left" DockPanel.Dock="Left"/>
    <Button Content="Fill"/>   <!-- remaining space -->
</DockPanel>
```

### Canvas — absolute
```xml
<Canvas>
    <Ellipse Canvas.Left="50" Canvas.Top="50" Width="100" Height="100" Fill="Red"/>
</Canvas>
```

### WrapPanel — wrapping
```xml
<WrapPanel>
    <Button Content="A" Width="100"/>
    <Button Content="B" Width="100"/>
    <Button Content="C" Width="100"/>
</WrapPanel>
```

## ۴. ContentControl

```xml
<ContentControl Content="Hello World"/>
<!-- یا با template -->
<ContentControl>
    <ContentControl.Template>
        <DataTemplate>
            <Border Background="LightBlue" Padding="10">
                <TextBlock Text="{Binding}"/>
            </Border>
        </DataTemplate>
    </ContentControl.Template>
</ContentControl>
```

## ۵. ItemsControl — lists

```xml
<ItemsControl ItemsSource="{Binding People}">
    <ItemsControl.ItemTemplate>
        <DataTemplate>
            <StackPanel Orientation="Horizontal">
                <TextBlock Text="{Binding Name}" FontWeight="Bold"/>
                <TextBlock Text="{Binding Age}" Margin="10,0,0,0"/>
            </StackPanel>
        </DataTemplate>
    </ItemsControl.ItemTemplate>
</ItemsControl>
```

## ۶. Common Properties

| Property | Description |
|---|---|
| `Margin` | Space around element |
| `Padding` | Space inside element |
| `HorizontalAlignment` | Left/Center/Right/Stretch |
| `VerticalAlignment` | Top/Center/Bottom/Stretch |
| `Width`/`Height` | Fixed size |
| `MinWidth`/`MaxWidth` | Constraints |

## ۷. Best Practices

- Grid برای complex layouts
- StackPanel برای simple sequential
- DockPanel برای toolbars/sidebars
- DataGrid برای tabular data
- ItemsControl برای custom lists

## جمع‌بندی
- WPF controls برای rich UI
- Panels برای layout flexibility
- DataGrid برای data display
- جلسهٔ بعد: Data Binding
