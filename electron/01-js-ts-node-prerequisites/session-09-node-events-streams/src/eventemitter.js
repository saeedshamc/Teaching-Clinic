// جلسه ۹ — EventEmitter
// اجرا: node src/eventemitter.js

import { EventEmitter } from "events";

console.log("=== EventEmitter Demo ===\n");

// کلاس سفارشی
class TaskManager extends EventEmitter {
  constructor() {
    super();
    this.tasks = [];
    this.setMaxListeners(50);
  }

  addTask(name) {
    const task = { id: this.tasks.length + 1, name, done: false };
    this.tasks.push(task);
    this.emit("task-added", task);
    return task;
  }

  completeTask(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.done = true;
      this.emit("task-completed", task);
    }
  }

  getPendingTasks() {
    return this.tasks.filter((t) => !t.done);
  }
}

const manager = new TaskManager();

// Listenerها
manager.on("task-added", (task) => {
  console.log(`✅ Task added: ${task.name} (ID: ${task.id})`);
});

manager.on("task-completed", (task) => {
  console.log(`🎉 Task completed: ${task.name}`);
});

// once — فقط یک‌بار
manager.once("first-task", () => {
  console.log("First task event received!");
});

// استفاده
console.log("--- Adding tasks ---");
manager.addTask("Write code");
manager.addTask("Review PR");
manager.addTask("Deploy app");

console.log("\n--- Completing tasks ---");
manager.completeTask(1);
manager.completeTask(3);

console.log("\n--- Pending tasks ---");
const pending = manager.getPendingTasks();
pending.forEach((t) => console.log(`  ⏳ ${t.name}`));

// removeListener
const handler = (data) => console.log(`Data: ${data}`);
manager.on("custom-data", handler);
manager.emit("custom-data", "test");
manager.off("custom-data", handler);
manager.emit("custom-data", "won't print");

// listenerCount
console.log(`\nListeners for 'task-added': ${manager.listenerCount("task-added")}`);

console.log("\nSESSION-09-EVENTS-OK");
