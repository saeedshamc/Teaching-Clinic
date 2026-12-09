// ماژول نمونه — export کردن

export function greet(name) {
  return `Hello, ${name}!`;
}

export const VERSION = "1.0.0";
export const AUTHOR = "Electron Course";

export function add(a, b) {
  return a + b;
}

// default export
export default function main() {
  console.log("Main function called");
  console.log(`Version: ${VERSION}`);
  console.log(`Greeting: ${greet("World")}`);
}
