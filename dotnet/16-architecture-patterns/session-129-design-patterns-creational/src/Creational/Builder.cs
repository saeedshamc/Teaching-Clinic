namespace Patterns129.Creational;

public class Report
{
    public string Title { get; set; } = "";
    public string Author { get; set; } = "";
    public List<string> Sections { get; set; } = new();
    public List<string> Charts { get; set; } = new();
    public string? Footer { get; set; }
}

public class ReportBuilder
{
    private readonly Report _report = new();

    public ReportBuilder WithTitle(string title) { _report.Title = title; return this; }
    public ReportBuilder WithAuthor(string author) { _report.Author = author; return this; }
    public ReportBuilder AddSection(string section) { _report.Sections.Add(section); return this; }
    public ReportBuilder AddChart(string chart) { _report.Charts.Add(chart); return this; }
    public ReportBuilder WithFooter(string footer) { _report.Footer = footer; return this; }

    public Report Build() => _report;
}
