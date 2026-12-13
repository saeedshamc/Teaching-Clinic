// جلسه ۷۵ — Controls و Events
namespace Session75;

static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new ControlsForm());
    }
}

public class ControlsForm : Form
{
    private readonly TextBox _txtName = new() { PlaceholderText = "Enter name", Location = new Point(20, 20), Width = 200 };
    private readonly ComboBox _cmbCategory = new() { DropDownStyle = ComboBoxStyle.DropDownList, Location = new Point(20, 60), Width = 200 };
    private readonly ListBox _lstItems = new() { Location = new Point(20, 100), Width = 200, Height = 100 };
    private readonly Button _btnAdd = new() { Text = "Add", Location = new Point(20, 210), Width = 90, Height = 30 };
    private readonly Label _lblResult = new() { Location = new Point(20, 250), AutoSize = true };

    public ControlsForm()
    {
        Text = "Controls Demo";
        Width = 500; Height = 350;
        StartPosition = FormStartPosition.CenterScreen;

        _cmbCategory.Items.AddRange(new object[] { "Electronics", "Books", "Clothing" });
        _cmbCategory.SelectedIndex = 0;

        _btnAdd.Click += BtnAdd_Click;
        _txtName.TextChanged += (s, e) => UpdateResult();
        _cmbCategory.SelectedIndexChanged += (s, e) => UpdateResult();
        _lstItems.SelectedIndexChanged += (s, e) => UpdateResult();

        Controls.AddRange(new Control[] { _txtName, _cmbCategory, _lstItems, _btnAdd, _lblResult });
    }

    private void BtnAdd_Click(object? sender, EventArgs e)
    {
        if (!string.IsNullOrWhiteSpace(_txtName.Text))
        {
            _lstItems.Items.Add($"{_txtName.Text} ({_cmbCategory.SelectedItem})");
            _txtName.Clear();
            _txtName.Focus();
        }
    }

    private void UpdateResult()
    {
        _lblResult.Text = $"Name: {_txtName.Text}, Category: {_cmbCategory.SelectedItem}, Items: {_lstItems.Items.Count}";
    }
}
