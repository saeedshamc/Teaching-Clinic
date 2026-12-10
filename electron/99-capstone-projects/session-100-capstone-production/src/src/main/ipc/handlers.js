const { ipcMain } = require("electron");
const db = require("../services/database");
const { validate, TaskCreateSchema, TaskUpdateSchema, ProjectSchema, SettingsSchema } = require("../../shared/schemas");
const { CHANNELS } = require("../../shared/constants");
const { rateLimit, auditLog } = require("../utils/security");

function setupIPC() {
  // Tasks
  ipcMain.handle(CHANNELS.TASKS.LIST, (event, filter) => {
    return db.listTasks(filter || {});
  });

  ipcMain.handle(CHANNELS.TASKS.GET, (event, id) => {
    return db.getTask(id);
  });

  ipcMain.handle(CHANNELS.TASKS.CREATE, (event, data) => {
    rateLimit(event.sender.id, "task:create", 30);
    const validated = validate(TaskCreateSchema, data);
    const task = db.createTask(validated);
    auditLog(event.sender.id, "task:create", task.id);
    return task;
  });

  ipcMain.handle(CHANNELS.TASKS.UPDATE, (event, id, data) => {
    rateLimit(event.sender.id, "task:update", 60);
    const validated = validate(TaskUpdateSchema, data);
    const task = db.updateTask(id, validated);
    auditLog(event.sender.id, "task:update", id);
    return task;
  });

  ipcMain.handle(CHANNELS.TASKS.DELETE, (event, id) => {
    rateLimit(event.sender.id, "task:delete", 20);
    db.deleteTask(id);
    auditLog(event.sender.id, "task:delete", id);
  });

  // Projects
  ipcMain.handle(CHANNELS.PROJECTS.LIST, () => {
    return db.listProjects();
  });

  ipcMain.handle(CHANNELS.PROJECTS.CREATE, (event, data) => {
    rateLimit(event.sender.id, "project:create", 10);
    const validated = validate(ProjectSchema, data);
    return db.createProject(validated.name, validated.color);
  });

  ipcMain.handle(CHANNELS.PROJECTS.DELETE, (event, id) => {
    db.deleteProject(id);
  });

  // Settings
  ipcMain.handle(CHANNELS.SETTINGS.GET, (event, key) => {
    return db.getSetting(key);
  });

  ipcMain.handle(CHANNELS.SETTINGS.SET, (event, key, value) => {
    const validated = validate(SettingsSchema, { [key]: value });
    db.setSetting(key, validated[key]);
  });
}

module.exports = { setupIPC };
