# پاسخ‌ها

## آسان
1. `appId` و `productName` را تغییر دهید
2. ```xml
   <key>com.apple.security.device.camera</key><true/>
   <key>com.apple.security.device.audio-input</key><true/>
   <key>com.apple.security.network.client</key><true/>
   ```

## متوسط
3. `bash scripts/make-icon.sh path/to/icon.png`
4. ```yaml
   extendInfo:
     NSCameraUsageDescription: "Your reason here"
   ```

## سخت
5. `npx electron-builder --mac --universal`
6. `minimumSystemVersion: "12.0"` در mac config
