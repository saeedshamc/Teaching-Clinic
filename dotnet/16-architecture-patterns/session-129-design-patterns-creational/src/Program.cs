using Patterns129.Creational;

// Singleton
var config1 = AppConfig.Instance;
var config2 = AppConfig.Instance;
Console.WriteLine($"Singleton: Same instance? {ReferenceEquals(config1, config2)}");

// Factory
var factory = new NotificationFactory();
var email = factory.Create("email");
var sms = factory.Create("sms");
email.Send("user@test.com", "Hello!");
sms.Send("+1234567890", "Hello!");

// Builder
var report = new ReportBuilder()
    .WithTitle("Monthly Report")
    .WithAuthor("John Doe")
    .AddSection("Introduction")
    .AddSection("Results")
    .AddChart("Sales Chart")
    .Build();
Console.WriteLine($"Report: {report.Title} by {report.Author}, {report.Sections.Count} sections");

// Prototype
var prototype = new Document { Title = "Template", Content = "Default content" };
var copy1 = prototype.CloneDocument();
copy1.Title = "Report Q1";
var copy2 = prototype.CloneDocument();
copy2.Title = "Report Q2";
Console.WriteLine($"Prototype: Original='{prototype.Title}', Copy1='{copy1.Title}', Copy2='{copy2.Title}'");
