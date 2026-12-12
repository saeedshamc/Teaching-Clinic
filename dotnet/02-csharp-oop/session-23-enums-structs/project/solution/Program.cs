// پاسخ پروژهٔ جلسه ۲۳
[Flags]
enum Permission { None = 0, Read = 1, Write = 2, Delete = 4, Execute = 8 }

struct FileInfo
{
    public string Name;
    public Permission Perms;
    public long Size;
    public bool CanRead => Perms.HasFlag(Permission.Read);
    public bool CanWrite => Perms.HasFlag(Permission.Write);
    public bool CanDelete => Perms.HasFlag(Permission.Delete);
}

var files = new List<FileInfo>
{
    new() { Name = "readme.txt", Perms = Permission.Read | Permission.Write, Size = 1024 },
    new() { Name = "script.sh", Perms = Permission.Read | Permission.Execute, Size = 4096 },
    new() { Name = "secret.key", Perms = Permission.Read, Size = 256 },
};

foreach (var f in files)
    Console.WriteLine($"{f.Name,-15} R:{f.CanRead} W:{f.CanWrite} D:{f.CanDelete} X:{f.Perms.HasFlag(Permission.Execute)}");
