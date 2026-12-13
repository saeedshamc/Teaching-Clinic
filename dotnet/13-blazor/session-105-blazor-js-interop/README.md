# جلسه ۱۰۵ — JavaScript Interop در Blazor

## اهداف یادگیری
- IJSRuntime برای JS calls
- Calling JS from C# (Blazor → JS)
- DotNetObjectReference برای JS → C#
- JS module imports
- Common interop patterns
- Security considerations

## پیش‌نیازها
- جلسهٔ ۱۰۴

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. IJSRuntime — Blazor → JS

```csharp
@inject IJSRuntime JS

// Call JS function
var result = await JS.InvokeAsync<string>("myFunction", arg1, arg2);

// Void function
await JS.InvokeVoidAsync("myFunction", arg);
```

## ۲. JS Function Example

```javascript
// wwwroot/js/app.js
window.myFunction = function (name) {
    return "Hello " + name;
};
window.myAlert = function (msg) {
    alert(msg);
};
```

```csharp
var greeting = await JS.InvokeAsync<string>("myFunction", "World");
await JS.InvokeVoidAsync("myAlert", "Hello!");
```

## ۳. JS → C# — DotNetObjectReference

وقتی JS نیاز به call C# method دارد:

```csharp
// C# — create reference
private DotNetObjectReference<Home>? objRef;

protected override async Task OnAfterRenderAsync(bool firstRender)
{
    if (firstRender)
    {
        objRef = DotNetObjectReference.Create(this);
        await JS.InvokeVoidAsync("registerCallback", objRef);
    }
}

// Method that JS can call
[JSInvokable]
public void JsCallback(string data)
{
    // handle JS callback
}
```

```javascript
// JS
window.registerCallback = function (dotNetRef) {
    window.blazorCallback = function (data) {
        dotNetRef.invokeMethodAsync('JsCallback', data);
    };
};
```

## ۴. JS Modules

```javascript
// wwwroot/js/myModule.js
export function myFunction() { }
export default { myFunction };
```

```csharp
// Import module
var module = await JS.InvokeAsync<IJSObjectReference>("import", "./js/myModule.js");
await module.InvokeVoidAsync("myFunction");
```

## ۵. Common Patterns

| Pattern | Use case |
|---|---|
| `localStorage` | Persist data |
| `navigator.clipboard` | Copy text |
| `window.scrollTo` | Scroll control |
| `alert/confirm` | Dialogs |
| `AudioContext` | Sound |
| `navigator.geolocation` | Location |
| `navigator.vibrate` | Haptics |

## ۶. IJSObjectReference — Module Reference

```csharp
private IJSObjectReference? module;

protected override async Task OnAfterRenderAsync(bool firstRender)
{
    if (firstRender)
        module = await JS.InvokeAsync<IJSObjectReference>("import", "./js/myModule.js");
}
```

## ۷. Error Handling

```csharp
try
{
    await JS.InvokeVoidAsync("myFunction");
}
catch (JSException ex)
{
    // JS error
}
```

## ۸. Security

- هرگز sensitive data را به JS نفرستید
- JS functions را validate کنید
- `IJSRuntime` فقط در `OnAfterRender` یا later — نه در `OnInitialized`
- Dispose `DotNetObjectReference` و `IJSObjectReference`

## ۹. Best Practices

- JS functions را در `wwwroot/js/` قرار دهید
- `IJSRuntime` inject کنید — نه `new`
- `DotNetObjectReference` را dispose کنید
- JS modules برای organized code
- Minimal JS — بیشتر logic در C#

## ۱۰. پروژهٔ این جلسه

- Browser info detection
- LocalStorage wrapper
- Alert/confirm dialogs
- Clipboard copy
- Sound/vibration/fullscreen
- GeoLocation

## جمع‌بندی
- IJSRuntime برای JS calls
- DotNetObjectReference برای JS→C#
- JS modules برای organized code
- Security: no sensitive data to JS
- جلسهٔ بعد: Auth و Deployment
