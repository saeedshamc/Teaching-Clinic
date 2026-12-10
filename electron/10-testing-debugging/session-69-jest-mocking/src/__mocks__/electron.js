// Manual mock for Electron — used by Jest moduleNameMapper.
const { EventEmitter } = require("events");

const ipcMainHandlers = new Map();

const ipcMain = {
  handle: jest.fn((channel, fn) => ipcMainHandlers.set(channel, fn)),
  on: jest.fn((channel, fn) => ipcMainHandlers.set(channel, fn)),
  removeHandler: jest.fn((channel) => ipcMainHandlers.delete(channel)),
  removeAllListeners: jest.fn(() => ipcMainHandlers.clear()),
};

const ipcRenderer = {
  invoke: jest.fn(),
  send: jest.fn(),
  on: jest.fn(),
};

const contextBridge = {
  exposeInMainWorld: jest.fn(),
};

const BrowserWindow = jest.fn(() => ({
  loadFile: jest.fn(),
  loadURL: jest.fn(),
  webContents: {
    send: jest.fn(),
    openDevTools: jest.fn(),
    on: jest.fn(),
    setWindowOpenHandler: jest.fn(),
    executeJavaScript: jest.fn(() => Promise.resolve()),
  },
  on: jest.fn(),
  show: jest.fn(),
  hide: jest.fn(),
  close: jest.fn(),
  isDestroyed: jest.fn(() => false),
}));

const app = {
  whenReady: jest.fn(() => Promise.resolve()),
  on: jest.fn(),
  quit: jest.fn(),
  getPath: jest.fn(() => "/mock/userData"),
  getName: jest.fn(() => "mock-app"),
  getVersion: jest.fn(() => "1.0.0"),
  isPackaged: false,
};

module.exports = {
  ipcMain,
  ipcRenderer,
  contextBridge,
  BrowserWindow,
  app,
  ipcMainHandlers, // expose for tests
};
