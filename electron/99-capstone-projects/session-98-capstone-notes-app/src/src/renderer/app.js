// Notes App renderer
let notes = [];
let currentNote = null;
let saveTimeout = null;

// ============ Init ============
async function init() {
  await loadNotes();
  document.getElementById("search").addEventListener("input", debounce(searchNotes, 300));
  document.getElementById("note-title").addEventListener("input", debounce(autoSave, 500));
  document.getElementById("note-content").addEventListener("input", debounce(autoSave, 500));

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key === "n") { e.preventDefault(); createNote(); }
      if (e.key === "s") { e.preventDefault(); autoSave(); }
      if (e.key === "f") { e.preventDefault(); document.getElementById("search").focus(); }
    }
  });
}

// ============ Notes ============
async function loadNotes() {
  notes = await window.api.listNotes();
  renderNoteList(notes);
}

async function createNote() {
  const note = await window.api.createNote({ title: "Untitled", content: "" });
  currentNote = note;
  showEditor(note);
  await loadNotes();
  document.getElementById("note-title").focus();
}

async function selectNote(id) {
  const note = await window.api.getNote(id);
  if (note) {
    currentNote = note;
    showEditor(note);
    renderNoteList(notes);
  }
}

async function autoSave() {
  if (!currentNote) return;

  const title = document.getElementById("note-title").value;
  const content = document.getElementById("note-content").value;

  document.getElementById("save-status").textContent = "Saving...";

  const updated = await window.api.updateNote(currentNote.id, { title, content });
  if (updated) {
    currentNote = updated;
    document.getElementById("save-status").textContent = "Saved";
    setTimeout(() => {
      document.getElementById("save-status").textContent = "";
    }, 2000);
    await loadNotes();
  }
}

async function deleteNote() {
  if (!currentNote) return;
  if (!confirm("Delete this note?")) return;
  await window.api.deleteNote(currentNote.id);
  currentNote = null;
  showEmpty();
  await loadNotes();
}

async function searchNotes() {
  const query = document.getElementById("search").value.trim();
  if (!query) {
    await loadNotes();
    return;
  }
  notes = await window.api.searchNotes(query);
  renderNoteList(notes);
}

// ============ UI ============
function renderNoteList(noteList) {
  const el = document.getElementById("note-list");
  el.innerHTML = "";

  noteList.forEach(note => {
    const div = document.createElement("div");
    div.className = "note-item" + (currentNote?.id === note.id ? " active" : "");
    div.innerHTML = `
      <h3>${escapeHtml(note.title)}</h3>
      <div class="meta">${formatDate(note.updatedAt)}</div>
      ${note.tags?.length ? `<div class="tags">${note.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>` : ""}
    `;
    div.onclick = () => selectNote(note.id);
    el.appendChild(div);
  });
}

function showEditor(note) {
  document.getElementById("editor").style.display = "flex";
  document.getElementById("empty").style.display = "none";
  document.getElementById("note-title").value = note.title;
  document.getElementById("note-content").value = note.content;
}

function showEmpty() {
  document.getElementById("editor").style.display = "none";
  document.getElementById("empty").style.display = "flex";
}

// ============ Import/Export ============
async function exportNotes() {
  const result = await window.api.exportToFile();
  if (result.ok) alert(`Exported to: ${result.path}`);
}

async function importNotes() {
  const result = await window.api.importFromFile();
  if (result.ok) {
    alert(`Imported ${result.count} notes`);
    await loadNotes();
  }
}

// ============ Utils ============
function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function formatDate(ts) {
  return new Date(ts).toLocaleDateString(undefined, {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
  });
}

// ============ Start ============
init();
