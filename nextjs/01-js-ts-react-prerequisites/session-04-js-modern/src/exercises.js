// JS Modern exercises — run with: node exercises.js

// 1. Arrow + destructuring
const users = [
  { id: 1, name: "Ali", age: 30, active: true },
  { id: 2, name: "Sara", age: 25, active: false },
  { id: 3, name: "Reza", age: 35, active: true },
];

// Get names of active users
const activeNames = users
  .filter(u => u.active)
  .map(u => u.name);
console.log("Active:", activeNames); // ["Ali", "Reza"]

// 2. Optional chaining + nullish
const user = users[0];
console.log(user?.address?.city ?? "No city"); // "No city"

// 3. Spread
const defaults = { role: "user", active: true };
const newUser = { ...defaults, name: "New", id: 4 };
console.log(newUser); // { role: "user", active: true, name: "New", id: 4 }

// 4. Reduce — group by active
const grouped = users.reduce((acc, u) => {
  const key = u.active ? "active" : "inactive";
  (acc[key] = acc[key] || []).push(u.name);
  return acc;
}, {});
console.log(grouped); // { active: ["Ali","Reza"], inactive: ["Sara"] }

// 5. Template literal
console.log(`Total users: ${users.length}, first: ${users[0]?.name ?? "none"}`);
