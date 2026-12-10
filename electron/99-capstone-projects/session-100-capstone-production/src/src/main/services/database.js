const Database = require("better-sqlite3");
const path = require("path");
const { app } = require("electron");

let db = null;

function getDb() {
  if (db) return db;
  const dbPath = path.join(app.getPath("userData"), "taskflow.db");
  db = new Database(dbPath);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  migrate(db);
  return db;
}

function migrate(database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      priority TEXT DEFAULT 'medium' CHECK(priority IN ('low','medium','high')),
      status TEXT DEFAULT 'todo' CHECK(status IN ('todo','in_progress','done')),
      project_id INTEGER,
      due_date TEXT,
      created_at INTEGER DEFAULT (strftime('%s','now')),
      updated_at INTEGER DEFAULT (strftime('%s','now')),
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL
    );
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      color TEXT DEFAULT '#89b4fa',
      created_at INTEGER DEFAULT (strftime('%s','now'))
    );
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
    CREATE INDEX IF NOT EXISTS idx_tasks_project ON tasks(project_id);
  `);
}

// Tasks
function createTask(data) {
  const stmt = getDb().prepare(`
    INSERT INTO tasks (title, description, priority, project_id, due_date)
    VALUES (?, ?, ?, ?, ?)
  `);
  const result = stmt.run(data.title, data.description || "", data.priority, data.projectId || null, data.dueDate || null);
  return getTask(result.lastInsertRowid);
}

function getTask(id) {
  return getDb().prepare("SELECT * FROM tasks WHERE id = ?").get(id);
}

function listTasks(filter = {}) {
  let sql = "SELECT t.*, p.name as project_name, p.color as project_color FROM tasks t LEFT JOIN projects p ON t.project_id = p.id WHERE 1=1";
  const params = [];
  if (filter.status) { sql += " AND t.status = ?"; params.push(filter.status); }
  if (filter.projectId) { sql += " AND t.project_id = ?"; params.push(filter.projectId); }
  if (filter.priority) { sql += " AND t.priority = ?"; params.push(filter.priority); }
  sql += " ORDER BY t.created_at DESC";
  return getDb().prepare(sql).all(...params);
}

function updateTask(id, data) {
  const fields = [];
  const params = [];
  const allowed = ["title", "description", "priority", "status", "project_id", "due_date"];
  for (const key of allowed) {
    if (data[key] !== undefined) {
      fields.push(`${key} = ?`);
      params.push(data[key]);
    }
  }
  if (!fields.length) return getTask(id);
  fields.push("updated_at = strftime('%s','now')");
  params.push(id);
  getDb().prepare(`UPDATE tasks SET ${fields.join(", ")} WHERE id = ?`).run(...params);
  return getTask(id);
}

function deleteTask(id) {
  getDb().prepare("DELETE FROM tasks WHERE id = ?").run(id);
}

// Projects
function createProject(name, color = "#89b4fa") {
  const stmt = getDb().prepare("INSERT INTO projects (name, color) VALUES (?, ?)");
  const result = stmt.run(name, color);
  return getDb().prepare("SELECT * FROM projects WHERE id = ?").get(result.lastInsertRowid);
}

function listProjects() {
  return getDb().prepare("SELECT * FROM projects ORDER BY name").all();
}

function deleteProject(id) {
  getDb().prepare("DELETE FROM projects WHERE id = ?").run(id);
}

// Settings
function getSetting(key, defaultValue = null) {
  const row = getDb().prepare("SELECT value FROM settings WHERE key = ?").get(key);
  return row ? JSON.parse(row.value) : defaultValue;
}

function setSetting(key, value) {
  getDb().prepare(`
    INSERT INTO settings (key, value) VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `).run(key, JSON.stringify(value));
}

module.exports = {
  getDb, createTask, getTask, listTasks, updateTask, deleteTask,
  createProject, listProjects, deleteProject,
  getSetting, setSetting,
};
