// پاسخ پروژهٔ جلسه ۶۷ — SQL Server Integration
Console.WriteLine("=== SQL Server Integration ===");
Console.WriteLine("Connection: Server=(localdb)\mssqllocaldb");
Console.WriteLine("Database: TeachingClinic");
Console.WriteLine("");
Console.WriteLine("Tables:");
Console.WriteLine("  Students (Id, Name, Age, Grade)");
Console.WriteLine("  Courses (Id, Title, TeacherId)");
Console.WriteLine("  Enrollments (StudentId, CourseId) — many-to-many");
Console.WriteLine("");
Console.WriteLine("Indexes:");
Console.WriteLine("  IX_Students_Grade ON Students(Grade)");
Console.WriteLine("  IX_Students_Name ON Students(Name)");
Console.WriteLine("");
Console.WriteLine("Stored Procedure:");
Console.WriteLine("  sp_GetStudentsByGrade @grade INT");
