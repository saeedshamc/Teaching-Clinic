# پاسخ تمرین‌های جلسه ۴۸

## آسان
1. `if(obj is string s){...} if(obj is int i){...}`
2. `obj switch{string s=>...,int i=>...,_=>("unknown")}`
3. `score switch{<50=>"F",<70=>"P",_=>("A")}`

## متوسط
4. `p is {Age:>=18}`
5. `{Age:>=18} p when p.Name.StartsWith("Dr")=>"Doctor"`

## سخت
`arr is [first, .., last]` — first و last capture می‌شوند، `..` بقیه را می‌گیرد.
