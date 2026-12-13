# پاسخ تمرین‌های جلسه ۵۱

## آسان
1. `Span<int> s=stackalloc int[10]; for(int i=0;i<10;i++)s[i]=i;`
2. `int[] a={1,2,3}; Span<int> s=a; s[0]=99;`
3. `ReadOnlySpan<char> s="hello"; var first=s[..s.IndexOf(' ')];`

## متوسط
4. `static bool TryParse(ReadOnlySpan<char> s,out int r){r=0;foreach(char c in s){if(!char.IsDigit(c))return false;r=r*10+(c-'0');}return true;}`
5. `async Task ProcessAsync(){Memory<byte> buf=new byte[1024]; await Task.Delay(1); buf.Span[0]=1;}`

## سخت
Span parsing بدون allocation — `text.AsSpan()` و slicing به‌جای `Split` که array می‌سازد.
