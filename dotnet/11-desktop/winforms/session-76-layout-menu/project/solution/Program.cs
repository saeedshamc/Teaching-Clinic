// پاسخ پروژهٔ جلسه ۷۶ — IDE-like Layout
namespace IDEApp;

static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new IDEForm());
    }
}

public class IDEForm : Form
{
    public IDEForm()
    {
        Text = "Mini IDE";
        Width = 1000; Height = 700;
        StartPosition = FormStartPosition.CenterScreen;

        // Menu
        var menu = new MenuStrip();
        var fileMenu = new ToolStripMenuItem("File");
        fileMenu.DropDownItems.Add("New", null, (s, e) => AddTab("Untitled"));
        fileMenu.DropDownItems.Add("Exit", null, (s, e) => Close());
        menu.Items.Add(fileMenu);
        MainMenuStrip = menu;

        // Toolbar
        var toolbar = new ToolStrip { Dock = DockStyle.Top };
        toolbar.Items.Add(new ToolStripButton("Save", null, (s, e) => MessageBox.Show("Saved")));
        toolbar.Items.Add(new ToolStripButton("Run", null, (s, e) => MessageBox.Show("Running...")));

        // Main split: sidebar + content
        var split = new SplitContainer { Dock = DockStyle.Fill, Orientation = Orientation.Vertical };
        split.Panel1MinSize = 150;
        split.Panel1.Controls.Add(new TreeView { Dock = DockStyle.Fill });
        split.Panel2.Controls.Add(new TabControl { Dock = DockStyle.Fill, Name = "docTabs" });

        // Status bar
        var statusBar = new StatusStrip { Dock = DockStyle.Bottom };
        statusBar.Items.Add(new ToolStripStatusLabel("Ready"));

        Controls.Add(split);
        Controls.Add(toolbar);
        Controls.Add(statusBar);
        Controls.Add(menu);
        split.BringToFront();
    }

    private void AddTab(string title)
    {
        var tabs = (TabControl)Controls.Find("docTabs", true)[0];
        var tab = new TabPage(title);
        tab.Controls.Add(new TextBox { Dock = DockStyle.Fill, Multiline = true, ScrollBars = ScrollBars.Both });
        tabs.TabPages.Add(tab);
        tabs.SelectedTab = tab;
    }
}
