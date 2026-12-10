# پاسخ‌ها

## آسان
1. `cd src && npm start` → `screenshot.png` در `src/` ذخیره می‌شود
2. `npx electron src/main/capture.js https://example.com out.png`

## متوسط
3. ```js
   win.webContents.on("paint", (event, dirty, image) => {
     fs.writeFileSync("frame.png", image.toPNG());
   });
   win.webContents.startPainting();
   ```
4. ```js
   await win.webContents.printToPDF({
     pageSize: "A4",
     printBackground: true,
     margins: { top: 0.5, bottom: 0.5 }
   });
   ```

## سخت
5. ```js
   // اسکن ARIA labels
   document.querySelectorAll("button").forEach(btn => {
     if (!btn.getAttribute("aria-label") && !btn.textContent.trim()) {
       console.warn("Button missing label:", btn);
     }
   });
   ```
6. ```js
   // Focus trap
   const modal = document.getElementById("modal");
   modal.addEventListener("keydown", (e) => {
     if (e.key === "Tab") {
       const focusable = modal.querySelectorAll("button, input, a");
       // trap focus logic
     }
   });
   ```
