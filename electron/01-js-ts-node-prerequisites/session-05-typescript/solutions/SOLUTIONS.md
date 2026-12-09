# پاسخ تمرین‌های جلسه ۵

## آسان

### ۱
```ts
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}
```

### ۲
```ts
type Priority = "low" | "medium" | "high";
```

## متوسط

### ۳
```ts
function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

interface User { id: number; name: string }
const users: User[] = [{ id: 1, name: "Ali" }];
console.log(findById(users, 1));  // { id: 1, name: "Ali" }
```

### ۴
```ts
type Event =
  | { type: "click"; x: number; y: number }
  | { type: "keypress"; key: string }
  | { type: "scroll"; direction: "up" | "down" };

function handleEvent(event: Event) {
  switch (event.type) {
    case "click":
      console.log(`Click at ${event.x}, ${event.y}`);
      break;
    case "keypress":
      console.log(`Key pressed: ${event.key}`);
      break;
    case "scroll":
      console.log(`Scroll ${event.direction}`);
      break;
  }
}
```

## سخت

### ۵
```ts
type Result<T, E = string> =
  | { ok: true; data: T }
  | { ok: false; error: E };

function divide(a: number, b: number): Result<number, string> {
  if (b === 0) {
    return { ok: false, error: "Division by zero" };
  }
  return { ok: true, data: a / b };
}

const result = divide(10, 2);
if (result.ok) {
  console.log(`Result: ${result.data}`);
} else {
  console.log(`Error: ${result.error}`);
}
```

### ۶
```ts
function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

const data: unknown = ["a", "b", "c"];
if (isStringArray(data)) {
  console.log(data.join(", "));
}
```
