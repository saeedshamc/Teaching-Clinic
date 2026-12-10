// In-memory note store — pure logic, no Electron imports.
const notes = new Map();
let seq = 1;

function list() {
  // Sort by insertion order (seq desc) — Date.now() can tie within the same ms.
  return [...notes.values()].sort((a, b) => b.seq - a.seq);
}

function add(title, tags = []) {
  if (typeof title !== "string" || title.trim().length === 0) {
    throw new Error("Title is required");
  }
  if (title.length > 200) throw new Error("Title too long");
  const note = {
    id: `n${seq}`,
    seq,
    title: title.trim(),
    tags: Array.isArray(tags) ? tags.filter(t => typeof t === "string") : [],
    createdAt: Date.now(),
  };
  notes.set(note.id, note);
  seq++;
  return note;
}

function remove(id) {
  if (typeof id !== "string") throw new Error("Invalid id");
  return notes.delete(id);
}

function findByTag(tag) {
  return list().filter(n => n.tags.includes(tag));
}

function clear() {
  notes.clear();
  seq = 1;
}

module.exports = { list, add, remove, findByTag, clear };
