# پروژهٔ ۱۳ — تبدیل نام‌گذاری کد

این ابزار نام متغیر و تابع را بین سبک‌ها عوض می‌کند: camel، Pascal، snake،
kebab و CONSTANT. جدا کردن کلمه‌ها با regex انجام می‌شود و مخفف‌هایی مثل
`HTTPServer` و `userID` هم درست شکسته می‌شوند.

```text
([a-z0-9])([A-Z])        مرز camel → "userName" به "user Name"
([A-Z]+)([A-Z][a-z])     مرز مخفف → "HTTPServer" به "HTTP Server"
[_\-.\s]+                جداکننده‌های snake، kebab، نقطه و فاصله
```

## خروجی واقعی JavaScript

```text
"userName" → ["user","name"]
"HTTPServer" → ["http","server"]
"userID" → ["user","id"]
"parse_html5_document" → ["parse","html5","document"]
"background-color" → ["background","color"]
"API_KEY" → ["api","key"]
"  my  mixed-Name " → ["my","mixed","name"]
--- styles ---
camel: getHttpResponseCode
pascal: GetHttpResponseCode
snake: get_http_response_code
kebab: get-http-response-code
constant: GET_HTTP_RESPONSE_CODE
error → unknown style: title
```

## خروجی واقعی پایتون

```text
'userName' → ['user', 'name']
'HTTPServer' → ['http', 'server']
'userID' → ['user', 'id']
'parse_html5_document' → ['parse', 'html5', 'document']
'background-color' → ['background', 'color']
'API_KEY' → ['api', 'key']
'  my  mixed-Name ' → ['my', 'mixed', 'name']
--- styles ---
camel: getHttpResponseCode
pascal: GetHttpResponseCode
snake: get_http_response_code
kebab: get-http-response-code
constant: GET_HTTP_RESPONSE_CODE
error → unknown style: title
```

## یافته‌ها

**۱) دو الگو برای شکستن کلمه لازم است.** `([a-z0-9])([A-Z])` مرز
`userName` را پیدا می‌کند، ولی `HTTPServer` را نه. الگوی دوم
`([A-Z]+)([A-Z][a-z])` مرز قبل از حرف بزرگ با حرف کوچک را می‌گیرد:
`HTTP` و `Server`. در `getHTTPResponseCode` هر دو الگو با هم
`get http response code` دادند.

**۲) ترتیب الگوها مهم است.** اگر الگوی مخفف اول اجرا می‌شد، `userName` هم
درست شکسته می‌شد، ولی `HTTPServer` به `H T T P Server` نمی‌شکست چون
`[A-Z]+` حریص است. ترتیب بالا هر دو نمونه را پوشش داد.

**۳) `userID` حرف آخر بزرگ را جدا کرد.** الگوی اول `rI` را دید و
`user ID` ساخت؛ نتیجه `user id` شد.

**۴) اعداد با حرف می‌مانند.** `parseHTML5Document` شد
`parse_html5_document`: الگو `5D` را جدا کرد ولی `HTML5` را نه، چون
`5` بین `HTML` و `D` است.

**۵) شش سبک با تابع‌های کوچک ساخته می‌شود.** `splitWords` یک بار کلمه‌ها را
می‌دهد و هر سبک فقط آن‌ها را وصل می‌کند: camel با حرف بزرگ از کلمهٔ دوم،
snake با `_`، kebab با `-`، constant با `_` و حروف بزرگ.

**۶) نام سبک بی‌توجه به بزرگی است.** `convert(name, 'KEBAB')` کار کرد.
سبک ناشناس `title` خطای `unknown style: title` داد.

**۷) رشتهٔ خالی و فاصلهٔ اضافه.** `splitWords('')` آرایهٔ خالی داد و
`'  my  mixed-Name '` سه کلمه. تبدیل دوطرفه هم بسته است:
`toCamel(toSnake('maxRetryCount'))` همان `maxRetryCount` شد.

## اجرا

```bash
node --test            # 18
py -3 -m pytest -q     # 18
node caseconvert.js
py -3 caseconvert.py
```
