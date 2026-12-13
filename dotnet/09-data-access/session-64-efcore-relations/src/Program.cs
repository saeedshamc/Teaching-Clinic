// جلسه ۶۴ — EF Core Relations
using Microsoft.EntityFrameworkCore;

var options = new DbContextOptionsBuilder<SchoolContext>()
    .UseInMemoryDatabase("school")
    .Options;

await using var db = new SchoolContext(options);
await db.Database.EnsureCreatedAsync();

// Seed
var teacher = new Teacher { Name = "Dr. Smith" };
var student1 = new Student { Name = "Ali", Teacher = teacher };
var student2 = new Student { Name = "Reza", Teacher = teacher };
var course = new Course { Title = "C# Programming", Teacher = teacher };
course.Students.Add(student1);
course.Students.Add(student2);

db.Teachers.Add(teacher);
await db.SaveChangesAsync();

Console.WriteLine($"Teacher: {teacher.Name}");
Console.WriteLine($"Students: {teacher.Students.Count}");
Console.WriteLine($"Course: {course.Title} with {course.Students.Count} students");

// Query with Include
var teachers = await db.Teachers
    .Include(t => t.Students)
    .Include(t => t.Courses)
    .ThenInclude(c => c.Students)
    .ToListAsync();

foreach (var t in teachers)
{
    Console.WriteLine($"\n{t.Name}:");
    Console.WriteLine($"  Students: {t.Students.Count}");
    foreach (var c in t.Courses)
        Console.WriteLine($"  Course: {c.Title} — {c.Students.Count} enrolled");
}

public class SchoolContext : DbContext
{
    public SchoolContext(DbContextOptions<SchoolContext> options) : base(options) { }
    public DbSet<Teacher> Teachers => Set<Teacher>();
    public DbSet<Student> Students => Set<Student>();
    public DbSet<Course> Courses => Set<Course>();
}

public class Teacher
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public List<Student> Students { get; set; } = new();
    public List<Course> Courses { get; set; } = new();
}

public class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int TeacherId { get; set; }
    public Teacher Teacher { get; set; } = null!;
    public List<Course> Courses { get; set; } = new();
}

public class Course
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public int TeacherId { get; set; }
    public Teacher Teacher { get; set; } = null!;
    public List<Student> Students { get; set; } = new();
}
