// جلسه ۱۳ — Nullable Types

int? age = null;
int? score = 95;
double? price = null;

// بررسی و دسترسی
Console.WriteLine($"age.HasValue={age.HasValue}, score={score}");
Console.WriteLine($"score.Value={score.Value}");

// null-coalescing
int safeAge = age ?? 18;
int safeScore = score ?? 0;
Console.WriteLine($"safeAge={safeAge}, safeScore={safeScore}");

// ??=
age ??= 25;
Console.WriteLine($"after ??= age={age}");

// GetValueOrDefault
int v1 = age.GetValueOrDefault();        // 25 (مقدار فعلی)
double v2 = price.GetValueOrDefault(99); // 99
Console.WriteLine($"v1={v1}, v2={v2}");

// متد با nullable return
static int? FindIndex(int[] arr, int target)
{
    for (int i = 0; i < arr.Length; i++)
        if (arr[i] == target) return i;
    return null;
}
int? idx = FindIndex(new[]{1,2,3}, 99);
Console.WriteLine($"idx={(idx?.ToString() ?? "not found")}");
