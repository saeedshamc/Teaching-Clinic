// جلسه ۵ — TypeScript: Generic‌ها
// اجرا: node src/generics.ts

// Generic function
function identity<T>(value: T): T {
  return value;
}

console.log(identity<string>("hello"));
console.log(identity<number>(42));
console.log(identity<boolean>(true));

// Generic با constraint
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}

console.log(`Length of "hello": ${getLength("hello")}`);
console.log(`Length of [1,2,3]: ${getLength([1, 2, 3])}`);

// Generic array
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

const nums: number[] = [1, 2, 3];
const strs: string[] = ["a", "b"];

console.log(`First num: ${first(nums)}`);
console.log(`First str: ${first(strs)}`);

// Generic interface
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

interface User {
  name: string;
  age: number;
}

const userResponse: ApiResponse<User> = {
  data: { name: "Ali", age: 30 },
  status: 200,
  message: "OK",
};

const listResponse: ApiResponse<User[]> = {
  data: [
    { name: "Ali", age: 30 },
    { name: "Sara", age: 25 },
  ],
  status: 200,
  message: "OK",
};

console.log(`User response: ${userResponse.data.name}`);
console.log(`List response: ${listResponse.data.length} users`);

// Generic class
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  get size(): number {
    return this.items.length;
  }
}

const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
numberStack.push(3);

console.log(`Stack size: ${numberStack.size}`);
console.log(`Stack top: ${numberStack.peek()}`);
console.log(`Popped: ${numberStack.pop()}`);

const stringStack = new Stack<string>();
stringStack.push("hello");
stringStack.push("world");
console.log(`String stack: ${stringStack.pop()}`);

console.log("\nSESSION-05-GENERICS-OK");
