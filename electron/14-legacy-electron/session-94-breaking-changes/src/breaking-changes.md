# Breaking Changes Reference

## Electron 12 (2021)
- `remote` module removed → use IPC
- `BrowserWindow` options deprecated

## Electron 14 (2022)
- `enableRemoteModule` removed
- `app.getAppPath()` behavior changes
- `nativeImage` API changes

## Electron 15 (2022)
- `session` permission handlers required
- `webContents` navigation event changes

## Electron 17 (2023)
- `contextBridge` security improvements
- `ipcRenderer` invoke/handle stable

## Electron 20 (2023)
- `nativeTheme` updates
- `systemPreferences` changes

## Electron 22 (2024)
- `utilityProcess` API stable
- `webContentsView` introduced
- `session` partition changes

## Electron 25 (2024)
- `BrowserView` deprecated → `WebContentsView`
- `webContents` print API changes

## Migration Checklist

- [ ] Update Electron version
- [ ] Check release notes
- [ ] Fix deprecated APIs
- [ ] Test IPC channels
- [ ] Verify security settings
- [ ] Test on all platforms
- [ ] Update dependencies
- [ ] Run tests
