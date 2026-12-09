# پاسخ‌ها

## آسان
1. در `handle`: `case "fib": n := int(req.Value); a,b:=0,1; for i:=0;i<n;i++ {a,b=b,a+b}; return a`
2. ```js
   function write(path, data, opts={}) {
     return new Promise((resolve,reject)=>{
       const port=new SerialPort({path,baudRate:opts.baudRate||9600});
       port.on('open',()=>{port.write(data+'\n',()=>port.close(()=>resolve()));});
       port.on('error',reject);
     });
   }
   ```

## متوسط
3. sidecar را با `net.Listen("tcp","127.0.0.1:0")` اجرا و پورت را در خط اول stdout چاپ کنید؛ JS با `net.Socket` وصل شود.
4. در `SidecarClient` فیلد `restarts` و حلقهٔ retry با `setTimeout(1000*2**n)`.

## سخت
5. `import "go.bug.st/serial"` → `ports, _ := serial.GetPortsList()` و `serial.Open(path, &serial.Mode{BaudRate:9600})`.
6. `console.time` در main + `Date.now()` در Go؛ معمولاً Go برای ۱۰۰k عدد چند برابر سریع‌تر است.
