# پاسخ‌ها
## آسان
1. `{label:"About",click:()=>dialog.showMessageBox({message:"v1.0"})}`
2. `{label:"Save As",accelerator:"CmdOrCtrl+Shift+S",click:...}`
## متوسط
3. `label: isFa ? "فایل" : "File"` در template
4. `webContents.on("context-menu",(e,p)=>{Menu.buildFromTemplate([...]).popup()})`
## سخت
5. `visible: condition` در MenuItem template
6. `{label:"Dark Mode",type:"checkbox",checked:isDark,onClick:...}`
