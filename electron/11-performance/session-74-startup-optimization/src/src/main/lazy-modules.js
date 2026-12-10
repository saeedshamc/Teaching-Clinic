// Lazy-loaded heavy modules — only loaded when needed.
let _store = null;
let _db = null;

function getStore() {
  if (!_store) {
    const Store = require("electron-store");
    _store = new Store();
  }
  return _store;
}

function getDb() {
  if (!_db) {
    // Simulated heavy module — in real app: better-sqlite3
    _db = { query: () => [], close: () => {} };
  }
  return _db;
}

module.exports = { getStore, getDb };
