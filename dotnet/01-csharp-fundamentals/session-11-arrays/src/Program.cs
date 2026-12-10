// جلسه ۱۱ — آرایه‌ها

int[] nums = { 5, 2, 8, 1, 9 };
Console.WriteLine($"Length: {nums.Length}");

// مرتب‌سازی و متدها
Array.Sort(nums);
Console.WriteLine($"Sorted: {string.Join(", ", nums)}");
Array.Reverse(nums);
Console.WriteLine($"Reversed: {string.Join(", ", nums)}");

// جستجو
Console.WriteLine($"IndexOf 8: {Array.IndexOf(nums, 8)}");
int found = Array.Find(nums, n => n > 5);
Console.WriteLine($"First >5: {found}");

// چندبعدی
int[,] grid = { {1,2,3}, {4,5,6} };
grid[1, 2] = 99;
Console.WriteLine($"grid[1,2]={grid[1,2]}, Length={grid.Length}, rank={grid.Rank}");

// jagged
int[][] jagged = { new[]{1,2}, new[]{3}, new[]{4,5,6} };
jagged[2][1] = 55;
Console.WriteLine($"jagged[2][1]={jagged[2][1]}");
