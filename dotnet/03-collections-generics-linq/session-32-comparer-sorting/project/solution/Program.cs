// پاسخ پروژهٔ جلسه ۳۲
public class Player
{
    public string Name { get; set; } = "";
    public int Score { get; set; }
    public int Level { get; set; }
}

public class ScoreComparer : IComparer<Player>
{
    public int Compare(Player? x, Player? y) => y?.Score.CompareTo(x?.Score ?? 0) ?? 0;
}

public class LevelThenScoreComparer : IComparer<Player>
{
    public int Compare(Player? x, Player? y)
    {
        if (x == null || y == null) return 0;
        int lvl = y.Level.CompareTo(x.Level);   // Level نزولی
        return lvl != 0 ? lvl : y.Score.CompareTo(x.Score);  // بعد Score نزولی
    }
}

var players = new List<Player>
{
    new() { Name = "علی", Score = 1000, Level = 5 }, new() { Name = "سارا", Score = 1500, Level = 3 },
    new() { Name = "رضا", Score = 800, Level = 7 }, new() { Name = "مریم", Score = 1200, Level = 5 },
    new() { Name = "کیان", Score = 900, Level = 4 },
};

Console.WriteLine("=== Top by Score ===");
foreach (var p in players.OrderByDescending(p => p.Score).Take(3))
    Console.WriteLine($"{p.Name}: {p.Score} (Lv{p.Level})");

Console.WriteLine("\n=== By Level then Score ===");
var sorted = new List<Player>(players);
sorted.Sort(new LevelThenScoreComparer());
sorted.ForEach(p => Console.WriteLine($"Lv{p.Level} {p.Name}: {p.Score}"));

Console.WriteLine("\n=== Groups by Level ===");
foreach (var g in players.GroupBy(p => p.Level).OrderByDescending(g => g.Key))
    Console.WriteLine($"Level {g.Key}: {g.Count()} — {string.Join(", ", g.OrderByDescending(p => p.Score).Select(p => p.Name))}");
