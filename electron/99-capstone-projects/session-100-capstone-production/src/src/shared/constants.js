// IPC channel constants — shared between main and preload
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

module.exports = { CHANNELS };
