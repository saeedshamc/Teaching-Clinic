// جلسه ۵۰ — Primary Constructors و Collection Expressions

// ۱. Primary constructor
var person = new Person("Ali", 30);
Console.WriteLine($"Person: {person.Name} ({person.Age})");

// ۲. Collection expression
int[] nums = [1, 2, 3, 4, 5];
List<int> list = [10, 20, 30];
IEnumerable<string> names = ["Ali", "Reza", "Sara"];
Console.WriteLine($"nums: {string.Join(", ", nums)}");
Console.WriteLine($"list: {string.Join(", ", list)}");

// ۳. Spread operator
int[] more = [.. nums, 6, 7];
int[] combined = [.. nums, .. more];
Console.WriteLine($"spread: {string.Join(", ", more)}");
Console.WriteLine($"combined: {string.Join(", ", combined)}");

// ۴. Collection expression در متد
static int[] Range(int start, int count) => [.. Enumerable.Range(start, count)];
Console.WriteLine($"Range: {string.Join(", ", Range(1, 5))}");

// ۵. Primary constructor + collection
var team = new Team("Dragons", [new Player("Ali", 25), new Player("Reza", 30)]);
Console.WriteLine($"{team.Name}: {team.Players.Length} players");

// ۶. Dictionary
var scores = new Dictionary<string, int> { ["Ali"] = 18, ["Reza"] = 15 };
Console.WriteLine($"Ali score: {scores["Ali"]}");

// ۷. Nested collection expressions
var matrix = new[]
{
    new[] { 1, 2, 3 },
    new[] { 4, 5, 6 },
    new[] { 7, 8, 9 }
};
Console.WriteLine($"Matrix[1][1]: {matrix[1][1]}");

public class Person(string name, int age)
{
    public string Name { get; } = name;
    public int Age { get; } = age;
    public string Description => $"{Name} is {Age} years old";
}

public record Player(string Name, int Age);

public class Team(string name, Player[] players)
{
    public string Name { get; } = name;
    public Player[] Players { get; } = players;
    public int Count => Players.Length;
}
