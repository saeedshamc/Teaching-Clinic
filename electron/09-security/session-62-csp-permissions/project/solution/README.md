# پاسخ پروژه

`ALLOWED_PERMISSIONS` را به یک `Set` قابل‌تغییر تبدیل کنید که IPC handler بتواند
add/delete کند. یک `ipcMain.handle("perm:list")` و `perm:set` اضافه کنید.
در `setPermissionRequestHandler` به‌جای Set ثابت، Set پویا را چک کنید.
