// Mock Electron for integration tests
export const ipcMain = {
  handlers: new Map(),
  handle(channel, fn) { this.handlers.set(channel, fn); },
  on(channel, fn) { this.handlers.set(channel, fn); },
};
export const BrowserWindow = () => ({
  loadFile: () => {},
  webContents: { send: () => {}, openDevTools: () => {} },
  on: () => {},
});
export const app = {
  whenReady: () => Promise.resolve(),
  on: () => {},
  quit: () => {},
  getPath: () => "/tmp",
  getVersion: () => "1.0.0",
};
