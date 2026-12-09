// پاسخ پروژه جلسه ۴ — Data Transformer

const users = [
  { id: 1, name: "Ali", age: 30, active: true, profile: { city: "Tehran" } },
  { id: 2, name: "Sara", age: 25, active: false },
  { id: 3, name: "Reza", age: 35, active: true, profile: { city: "Isfahan" } },
  { id: 4, name: "Maryam", age: 28, active: true },
];

function transformUsers(userList) {
  return userList
    .filter((u) => u.active)
    .map((u) => {
      const { name, age } = u;
      const city = u.profile?.city ?? "Unknown";
      return `${name} (${age}) — ${city}`;
    });
}

const result = transformUsers(users);
console.log(result.join("\n"));
// Ali (30) — Tehran
// Reza (35) — Isfahan
// Maryam (28) — Unknown

console.log("\nPROJECT-COMPLETE");
