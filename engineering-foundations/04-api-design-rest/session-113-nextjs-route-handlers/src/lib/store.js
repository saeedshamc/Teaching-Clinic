export const patients = new Map([
  [1, { id: 1, name: "Ali", age: 30, email: "ali@test.com", status: "active" }],
  [2, { id: 2, name: "Reza", age: 25, email: "reza@test.com", status: "active" }],
]);
export const appointments = [];
let nextId = 3;
export function nextPatientId() { return nextId++; }
