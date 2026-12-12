// پاسخ پروژهٔ جلسه ۳۱
public record Department(int Id, string Name);
public record Employee(int Id, string Name, int DeptId);
public record Project(int Id, string Name, int EmployeeId);

var depts = new[] { new Department(1,"فروش"), new Department(2,"فنی"), new Department(3,"HR") };
var emps = new[]
{
    new Employee(1,"علی",1), new Employee(2,"سارا",1), new Employee(3,"رضا",2),
    new Employee(4,"مریم",2), new Employee(5,"کیان",3),
};
var projects = new[]
{
    new Project(1,"P1",1), new Project(2,"P2",1), new Project(3,"P3",2),
    new Project(4,"P4",3), new Project(5,"P5",4), new Project(6,"P6",4),
};

// کارمندان با بیش از ۲ پروژه
var busy = from e in emps
           join p in projects on e.Id equals p.EmployeeId into pg
           where pg.Count() > 1
           select new { e.Name, ProjectCount = pg.Count() };
Console.WriteLine("=== کارمندان پرکار ===");
foreach (var b in busy) Console.WriteLine($"{b.Name}: {b.ProjectCount} پروژه");

// دپارتمان با بیشترین کارمند
var topDept = from d in depts
              join e in emps on d.Id equals e.DeptId into eg
              orderby eg.Count() descending
              select new { d.Name, Count = eg.Count() };
Console.WriteLine("\n=== دپارتمان‌ها ===");
foreach (var d in topDept) Console.WriteLine($"{d.Name}: {d.Count} کارمند");

// join سه‌جدولی
var deptProjects = from d in depts
                   join e in emps on d.Id equals e.DeptId
                   join p in projects on e.Id equals p.EmployeeId
                   select new { Dept = d.Name, Emp = e.Name, Proj = p.Name };
Console.WriteLine("\n=== پروژه‌ها per دپارتمان ===");
foreach (var x in deptProjects) Console.WriteLine($"{x.Dept} → {x.Emp}: {x.Proj}");
