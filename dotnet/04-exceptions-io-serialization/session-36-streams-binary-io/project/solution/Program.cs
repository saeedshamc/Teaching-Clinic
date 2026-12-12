// پاسخ پروژهٔ جلسه ۳۶
using System.IO.Compression;
using System.Security.Cryptography;
using System.Text.Json;

public class BackupService
{
    private readonly string _backupDir;
    public BackupService(string backupDir) { _backupDir = backupDir; Directory.CreateDirectory(backupDir); }

    public void Backup(string sourceDir)
    {
        var manifest = new List<object>();
        foreach (var file in Directory.GetFiles(sourceDir))
        {
            var name = Path.GetFileName(file);
            var backupPath = Path.Combine(_backupDir, name + ".gz");
            using (var input = File.OpenRead(file))
            using (var output = File.Create(backupPath))
            using (var gzip = new GZipStream(output, CompressionMode.Compress))
                input.CopyTo(gzip);

            using var md5 = MD5.Create();
            var hash = Convert.ToHexString(md5.ComputeHash(File.ReadAllBytes(file)));
            manifest.Add(new { File = name, Hash = hash, Size = new FileInfo(file).Length });
            Console.WriteLine($"Backed up: {name}");
        }
        File.WriteAllText(Path.Combine(_backupDir, "manifest.json"), JsonSerializer.Serialize(manifest, new JsonSerializerOptions { WriteIndented = true }));
    }

    public void Restore(string targetDir)
    {
        Directory.CreateDirectory(targetDir);
        foreach (var gzFile in Directory.GetFiles(_backupDir, "*.gz"))
        {
            var originalName = Path.GetFileNameWithoutExtension(Path.GetFileNameWithoutExtension(gzFile));
            var targetPath = Path.Combine(targetDir, originalName);
            using var input = new GZipStream(File.OpenRead(gzFile), CompressionMode.Decompress);
            using var output = File.Create(targetPath);
            input.CopyTo(output);
            Console.WriteLine($"Restored: {originalName}");
        }
    }
}

// تست
var src = Path.Combine(Path.GetTempPath(), "backup_src");
var bak = Path.Combine(Path.GetTempPath(), "backup_dst");
var res = Path.Combine(Path.GetTempPath(), "backup_restore");
Directory.CreateDirectory(src);
File.WriteAllText(Path.Combine(src, "file1.txt"), "محتوای فایل ۱");
File.WriteAllText(Path.Combine(src, "file2.txt"), "محتوای فایل ۲ — بزرگ‌تر");

var svc = new BackupService(bak);
svc.Backup(src);
svc.Restore(res);
Console.WriteLine($"Restored files: {Directory.GetFiles(res).Length}");

// cleanup
Directory.Delete(src, true); Directory.Delete(bak, true); Directory.Delete(res, true);
