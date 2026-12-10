const { contextBridge, ipcRenderer } = require("electron");

// Channel names duplicated here because sandboxed preload cannot require local files
const CHANNELS = {
  TASKS: {
    LIST: "tasks:list",
    GET: "tasks:get",
    CREATE: "tasks:create",
    UPDATE: "tasks:update",
    DELETE: "tasks:delete",
  },
  PROJECTS: {
    LIST: "projects:list",
    CREATE: "projects:create",
    DELETE: "projects:delete",
  },
  SETTINGS: {
    GET: "settings:get",
    SET: "settings:set",
  },
  UPDATER: {
    CHECK: "updater:check",
    DOWNLOAD: "updater:download",
    INSTALL: "updater:install",
    STATUS: "updater:status",
  },
};

contextBridge.exposeInMainWorld("taskflow", {
  // Tasks
  listTasks: (filter) => ipcRenderer.invoke(CHANNELS.TASKS.LIST, filter),
  getTask: (id) => ipcRenderer.invoke(CHANNELS.TASKS.GET, id),
  createTask: (data) => ipcRenderer.invoke(CHANNELS.TASKS.CREATE, data),
  updateTask: (id, data) => ipcRenderer.invoke(CHANNELS.TASKS.UPDATE, id, data),
  deleteTask: (id) => ipcRenderer.invoke(CHANNELS.TASKS.DELETE, id),

  // Projects
  listProjects: () => ipcRenderer.invoke(CHANNELS.PROJECTS.LIST),
  createProject: (data) => ipcRenderer.invoke(CHANNELS.PROJECTS.CREATE, data),
  deleteProject: (id) => ipcRenderer.invoke(CHANNELS.PROJECTS.DELETE, id),

  // Settings
  getSetting: (key) => ipcRenderer.invoke(CHANNELS.SETTINGS.GET, key),
  setSetting: (key, value) => ipcRenderer.invoke(CHANNELS.SETTINGS.SET, key, value),

  // Updater
  checkUpdate: () => ipcRenderer.invoke(CHANNELS.UPDATER.CHECK),
  downloadUpdate: () => ipcRenderer.invoke(CHANNELS.UPDATER.DOWNLOAD),
  installUpdate: () => ipcRenderer.invoke(CHANNELS.UPDATER.INSTALL),
  onUpdateStatus: (callback) => {
    ipcRenderer.on(CHANNELS.UPDATER.STATUS, (event, data) => callback(data));
  },

  // Shortcuts
  onShortcut: (callback) => {
    ipcRenderer.on("shortcut:new-task", () => callback("new-task"));
    ipcRenderer.on("shortcut:settings", () => callback("settings"));
  },
});
