// جلسه ۶ — Promise basics
// اجرا: node src/promises.js

console.log("=== Promises ===\n");

// Promise constructor
const promise1 = new Promise((resolve) => {
  setTimeout(() => resolve("Task 1 done"), 1000);
});

const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    if (Math.random() > 0.5) {
      resolve("Task 2 success");
    } else {
      reject(new Error("Task 2 failed"));
    }
  }, 1500);
});

// .then() و .catch()
promise1.then((result) => {
  console.log(`promise1: ${result}`);
});

promise2
  .then((result) => console.log(`promise2: ${result}`))
  .catch((err) => console.log(`promise2 error: ${err.message}`));

// Promise.resolve و Promise.reject
const resolved = Promise.resolve("Immediate resolve");
const rejected = Promise.reject(new Error("Immediate reject"));

resolved.then((v) => console.log(v));
rejected.catch((e) => console.log(`Caught: ${e.message}`));

// Chaining
function fetchUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id, name: `User ${id}` }), 500);
  });
}

fetchUser(1)
  .then((user) => {
    console.log(`Fetched: ${user.name}`);
    return user.id * 2;
  })
  .then((doubleId) => {
    console.log(`Double ID: ${doubleId}`);
  })
  .catch((err) => console.error(err));

// Promise.all
Promise.all([promise1, Promise.resolve("instant")]).then((results) => {
  console.log(`Promise.all: [${results.join(", ")}]`);
});

setTimeout(() => console.log("\nSESSION-06-PROMISES-OK"), 2000);
