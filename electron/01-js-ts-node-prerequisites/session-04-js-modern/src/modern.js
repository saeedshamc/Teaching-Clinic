// جلسه ۴ — JavaScript مدرن (ES2020+)
// اجرا: node src/modern.js

console.log("=== Modern JavaScript ===\n");

// ─── let و const ───
const PI = 3.14159;
let counter = 0;
counter++;
console.log(`const PI: ${PI}, let counter: ${counter}`);

// ─── Arrow functions ───
const add = (a, b) => a + b;
const square = x => x * x;
const greet = name => `Hello ${name}`;

console.log(`add(2,3): ${add(2, 3)}`);
console.log(`square(4): ${square(4)}`);
console.log(`greet: ${greet("Electron")}`);

// ─── Template literals ───
const user = { name: "Sara", role: "Developer" };
console.log(`User: ${user.name} (${user.role})`);
console.log(`Multi-line:
  Line 1
  Line 2`);

// ─── Destructuring ───
const { name, role } = user;
console.log(`Destructured: ${name} is ${role}`);

const [first, second, ...rest] = [10, 20, 30, 40];
console.log(`Array destructuring: first=${first}, second=${second}, rest=[${rest}]`);

const config = { server: { host: "localhost", port: 3000 } };
const { server: { host, port } } = config;
console.log(`Nested destructuring: ${host}:${port}`);

// ─── Spread و Rest ───
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(`Spread array: [${arr2}]`);

const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
console.log(`Spread object:`, obj2);

const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log(`Rest params sum(1,2,3,4,5): ${sum(1, 2, 3, 4, 5)}`);

// ─── Optional chaining و Nullish coalescing ───
const data = {
  user: {
    name: "Ali",
    profile: {
      bio: "Developer"
    }
  }
};

console.log(`Optional chaining: ${data.user?.profile?.bio}`);
console.log(`Safe access missing: ${data.user?.profile?.avatar?.url ?? "no avatar"}`);
console.log(`Nullish coalescing: ${data.user?.age ?? 25}`);
console.log(`Zero is not nullish: ${0 ?? "default"}`);
console.log(`Empty string is not nullish: ${"" ?? "default"}`);

// ─── Object methods shorthand ───
const person = {
  name: "Reza",
  greet() {
    return `Hi, I'm ${this.name}`;
  },
  // arrow function برای حفظ this
  greetArrow: () => `Arrow: ${person.name}`
};

console.log(person.greet());
console.log(person.greetArrow());

// ─── Array methods مدرن ───
const numbers = [1, 2, 3, 4, 5];
console.log(`map: ${numbers.map(n => n * 2)}`);
console.log(`filter: ${numbers.filter(n => n % 2 === 0)}`);
console.log(`reduce: ${numbers.reduce((a, b) => a + b, 0)}`);
console.log(`find: ${numbers.find(n => n > 3)}`);
console.log(`includes: ${numbers.includes(3)}`);
console.log(`flat: ${[[1, 2], [3, 4]].flat()}`);

// ─── Optional catch binding ───
try {
  JSON.parse("invalid");
} catch {
  console.log("Caught error without binding");
}

console.log("\nSESSION-04-OK");
