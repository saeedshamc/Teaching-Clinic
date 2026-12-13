// جلسه ۷۶ — Layout و Menu
namespace Session76;

static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new LayoutForm());
    }
}

public class LayoutForm : Form
{
    public LayoutForm()
    {
        Text = "Layout Demo";
        Width = 800; Height = 600;
        StartPosition = FormStartPosition.CenterScreen;

        // MenuStrip
        var menu = new MenuStrip();
        var fileMenu = new ToolStripMenuItem("File");
        fileMenu.DropDownItems.Add("New", null, (s, e) => MessageBox.Show("New file"));
        fileMenu.DropDownItems.Add("Open", null, (s, e) => MessageBox.Show("Open file"));
        fileMenu.DropDownItems.Add(new ToolStripSeparator());
        fileMenu.DropDownItems.Add("Exit", null, (s, e) => Close());
        menu.Items.Add(fileMenu);

        var editMenu = new ToolStripMenuItem("Edit");
        editMenu.DropDownItems.Add("Copy", null, (s, e) => MessageBox.Show("Copy"));
        editMenu.DropDownItems.Add("Paste", null, (s, e) => MessageBox.Show("Paste"));
        menu.Items.Add(editMenu);
        MainMenuStrip = menu;
        Controls.Add(menu);

        // SplitContainer — vertical split
        var split = new SplitContainer
        {
            Dock = DockStyle.Fill,
            Orientation = Orientation.Vertical
        };
        split.Panel1.Controls.Add(new Label { Text = "Left Panel", Dock = DockStyle.Fill, TextAlign = ContentAlignment.MiddleCenter });
        split.Panel2.Controls.Add(new Label { Text = "Right Panel", Dock = DockStyle.Fill, TextAlign = ContentAlignment.MiddleCenter });
        Controls.Add(split);
        split.BringToFront();
    }
}
