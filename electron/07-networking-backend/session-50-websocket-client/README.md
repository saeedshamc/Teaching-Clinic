# جلسه ۵۰ — WebSocket Client

## اهداف یادگیری
- WebSocket در renderer (Web API)
- WebSocket در main (با `ws` package)
- auto-reconnect
- message handling (text/binary)
- heartbeat/ping-pong
- error handling

## پیش‌نیازها
- جلسه ۴۹: fetch و net

## مدت زمان پیشنهادی
۴۵ دقیقه

## WebSocket در Renderer

```js
// renderer — Web API
const ws = new WebSocket("wss://echo.websocket.org");

ws.onopen = () => ws.send("Hello");
ws.onmessage = (e) => console.log("Received:", e.data);
ws.onerror = (e) => console.error("Error:", e);
ws.onclose = () => console.log("Closed");
```

## WebSocket در Main (ws package)

```js
const WebSocket = require("ws");

const ws = new WebSocket("wss://api.example.com/ws");

ws.on("open", () => ws.send(JSON.stringify({ type: "auth", token })));
ws.on("message", (data) => console.log("Received:", data.toString()));
ws.on("close", () => console.log("Closed"));
ws.on("error", (err) => console.error("Error:", err));
```

## Auto-Reconnect

```js
class ReconnectingWebSocket {
  constructor(url, options = {}) {
    this.url = url;
    this.reconnectInterval = options.reconnectInterval || 3000;
    this.maxRetries = options.maxRetries || Infinity;
    this.retries = 0;
    this.connect();
  }

  connect() {
    this.ws = new WebSocket(this.url);
    this.ws.onopen = () => { this.retries = 0; this.onopen?.(); };
    this.ws.onmessage = (e) => this.onmessage?.(e);
    this.ws.onclose = () => {
      if (this.retries < this.maxRetries) {
        this.retries++;
        setTimeout(() => this.connect(), this.reconnectInterval);
      }
    };
    this.ws.onerror = (e) => this.onerror?.(e);
  }

  send(data) { this.ws?.readyState === WebSocket.OPEN && this.ws.send(data); }
  close() { this.ws?.close(); }
}
```

## کد جلسه
`src/` — WebSocket chat client

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- WebSocket بدون wss:// در production → insecure
- فراموش کردن ping/pong → connection drop
- send قبل از open → error

## جمع‌بندی
- WebSocket برای real-time
- ws package برای main
- auto-reconnect pattern
- جلسه بعد: سرور محلی Express
