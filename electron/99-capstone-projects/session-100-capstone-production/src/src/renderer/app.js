let tasks = [];
let projects = [];
let selectedProject = null;

const $ = (id) => document.getElementById(id);

// Load initial data
async function init() {
  projects = await window.taskflow.listProjects();
  renderProjects();
  await loadTasks();
  setupEvents();
  checkForUpdates();
}

async function loadTasks() {
  const filter = {};
  const status = $("filter-status").value;
  const priority = $("filter-priority").value;
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (selectedProject) filter.projectId = selectedProject;

  tasks = await window.taskflow.listTasks(filter);
  renderTasks();
}

function renderProjects() {
  $("project-list").innerHTML = projects.map(p => `
    <li data-id="${p.id}" class="${selectedProject === p.id ? "active" : ""}">
      <span style="color:${p.color}">●</span> ${p.name}
    </li>
  `).join("");

  $("task-project").innerHTML = '<option value="">No project</option>' +
    projects.map(p => `<option value="${p.id}">${p.name}</option>`).join("");

  document.querySelectorAll("#project-list li").forEach(li => {
    li.onclick = () => {
      selectedProject = selectedProject === parseInt(li.dataset.id) ? null : parseInt(li.dataset.id);
      renderProjects();
      loadTasks();
    };
  });
}

function renderTasks() {
  $("task-list").innerHTML = tasks.map(t => `
    <div class="task-card" data-id="${t.id}">
      <div>
        <div class="title">${escapeHtml(t.title)}</div>
        <div class="meta">
          ${t.project_name ? `<span style="color:${t.project_color}">●</span> ${t.project_name} · ` : ""}
          <span class="priority-${t.priority}">${t.priority}</span> · ${t.status}
          ${t.due_date ? ` · Due: ${t.due_date}` : ""}
        </div>
      </div>
      <div class="task-actions">
        <button onclick="cycleStatus(${t.id})">${nextStatus(t.status)}</button>
        <button onclick="deleteTask(${t.id})">Delete</button>
      </div>
    </div>
  `).join("");
}

function nextStatus(status) {
  return { todo: "Start", in_progress: "Done", done: "Reopen" }[status] || "Start";
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

async function cycleStatus(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  const next = { todo: "in_progress", in_progress: "done", done: "todo" }[task.status];
  await window.taskflow.updateTask(id, { status: next });
  await loadTasks();
}

async function deleteTask(id) {
  if (!confirm("Delete this task?")) return;
  await window.taskflow.deleteTask(id);
  await loadTasks();
}

function setupEvents() {
  $("btn-new-task").onclick = () => $("task-modal").classList.remove("hidden");
  $("btn-settings").onclick = () => alert("Settings: theme, language, auto-update");
  $("filter-status").onchange = loadTasks;
  $("filter-priority").onchange = loadTasks;

  $("task-form").onsubmit = async (e) => {
    e.preventDefault();
    const data = {
      title: $("task-title").value,
      description: $("task-desc").value,
      priority: $("task-priority").value,
      projectId: $("task-project").value ? parseInt($("task-project").value) : null,
      dueDate: $("task-due").value || null,
    };
    await window.taskflow.createTask(data);
    closeModal();
    $("task-form").reset();
    await loadTasks();
  };

  $("new-project-form").onsubmit = async (e) => {
    e.preventDefault();
    const name = $("project-name").value.trim();
    if (!name) return;
    await window.taskflow.createProject({ name });
    $("project-name").value = "";
    projects = await window.taskflow.listProjects();
    renderProjects();
  };

  window.taskflow.onShortcut((action) => {
    if (action === "new-task") $("task-modal").classList.remove("hidden");
  });

  window.taskflow.onUpdateStatus((status) => {
    $("update-status").textContent = `Update: ${status.status}${status.percent ? ` ${status.percent}%` : ""}`;
  });
}

function closeModal() {
  $("task-modal").classList.add("hidden");
}

async function checkForUpdates() {
  const result = await window.taskflow.checkUpdate();
  if (result.status === "available") {
    $("update-status").textContent = `Update v${result.updateInfo?.version} available`;
  }
}

window.addEventListener("DOMContentLoaded", init);
