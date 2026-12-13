// پاسخ پروژهٔ جلسه ۷۵ — Contact Manager
namespace ContactApp;

static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new ContactForm());
    }
}

public class Contact
{
    public string Name { get; set; } = "";
    public string Phone { get; set; } = "";
    public string Email { get; set; } = "";
}

public class ContactForm : Form
{
    private readonly List<Contact> _contacts = new();
    private readonly DataGridView _grid = new() { Dock = DockStyle.Fill, AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill, ReadOnly = true };
    private readonly TextBox _txtName = new() { PlaceholderText = "Name", Width = 150 };
    private readonly TextBox _txtPhone = new() { PlaceholderText = "Phone", Width = 120 };
    private readonly TextBox _txtEmail = new() { PlaceholderText = "Email", Width = 180 };
    private readonly Button _btnAdd = new() { Text = "Add", Width = 80 };
    private readonly Button _btnDelete = new() { Text = "Delete", Width = 80 };
    private readonly TextBox _txtSearch = new() { PlaceholderText = "Search...", Width = 200 };

    public ContactForm()
    {
        Text = "Contact Manager";
        Width = 800; Height = 500;
        StartPosition = FormStartPosition.CenterScreen;

        _grid.Columns.Add("Name", "Name");
        _grid.Columns.Add("Phone", "Phone");
        _grid.Columns.Add("Email", "Email");

        var topPanel = new FlowLayoutPanel { Dock = DockStyle.Top, Height = 50, Padding = new Padding(5) };
        topPanel.Controls.AddRange(new Control[] { _txtName, _txtPhone, _txtEmail, _btnAdd, _btnDelete, _txtSearch });

        _btnAdd.Click += BtnAdd_Click;
        _btnDelete.Click += BtnDelete_Click;
        _txtSearch.TextChanged += (s, e) => RefreshGrid();

        Controls.Add(_grid);
        Controls.Add(topPanel);
        _grid.BringToFront();
    }

    private void BtnAdd_Click(object? sender, EventArgs e)
    {
        if (string.IsNullOrWhiteSpace(_txtName.Text)) { MessageBox.Show("Name required"); return; }
        _contacts.Add(new Contact { Name = _txtName.Text, Phone = _txtPhone.Text, Email = _txtEmail.Text });
        _txtName.Clear(); _txtPhone.Clear(); _txtEmail.Clear();
        RefreshGrid();
    }

    private void BtnDelete_Click(object? sender, EventArgs e)
    {
        if (_grid.CurrentRow != null)
        {
            var idx = _grid.CurrentRow.Index;
            if (idx >= 0 && idx < _contacts.Count) { _contacts.RemoveAt(idx); RefreshGrid(); }
        }
    }

    private void RefreshGrid()
    {
        _grid.Rows.Clear();
        var search = _txtSearch.Text.ToLower();
        foreach (var c in _contacts.Where(c => c.Name.ToLower().Contains(search) || c.Phone.Contains(search)))
            _grid.Rows.Add(c.Name, c.Phone, c.Email);
    }
}
