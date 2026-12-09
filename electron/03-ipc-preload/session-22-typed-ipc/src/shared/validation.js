// Runtime validation برای payloadهای IPC
function validateUser(data) {
  if (!data || typeof data !== "object") throw new Error("user must be object");
  if (typeof data.name !== "string" || !data.name.trim() || data.name.length > 100) {
    throw new Error("name: required string, max 100 chars");
  }
  if (typeof data.age !== "number" || data.age < 0 || data.age > 150 || !Number.isInteger(data.age)) {
    throw new Error("age: integer 0-150");
  }
  if (typeof data.email !== "string" || !/^[^@]+@[^@]+\.[^@]+$/.test(data.email)) {
    throw new Error("email: invalid format");
  }
  return {
    name: data.name.trim(),
    age: data.age,
    email: data.email.trim().toLowerCase(),
  };
}

function validateId(id) {
  if (typeof id !== "number" || !Number.isInteger(id) || id <= 0) {
    throw new Error("id: positive integer required");
  }
  return id;
}

module.exports = { validateUser, validateId };
