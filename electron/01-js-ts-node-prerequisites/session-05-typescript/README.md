# جلسه ۵ — TypeScript

## اهداف یادگیری
- چرا TypeScript در Electron
- تایپ‌های پایه: string، number، boolean، array، object
- Interface و Type
- Union و Intersection types
- Generic‌ها
- `enum` و `as const`
- Type narrowing و type guards
- tsconfig.json

## پیش‌نیازها
- جلسه ۴: JavaScript مدرن

## مدت زمان پیشنهادی
۶۰–۷۵ دقیقه

## چرا TypeScript؟

Electron پروژه‌های بزرگ است — Main Process، Preload و Renderer هر کدام hundreds خط کد دارند. TypeScript:

- خطاها را در compile-time می‌گیرد نه runtime
- IDE autocomplete و refactoring امن می‌دهد
- مستندات زنده برای APIها

## تایپ‌های پایه

```ts
let name: string = "Ali";
let age: number = 30;
let active: boolean = true;
let scores: number[] = [1, 2, 3];
let user: { name: string; age: number } = { name: "Sara", age: 25 };
let anything: any = "could be anything";  // ❌ از any پرهیز کنید
let unknownVal: unknown = "must narrow before use"; // ✅ امن‌تر
```

## Interface و Type

```ts
// interface — برای object shape
interface User {
  id: number;
  name: string;
  email?: string;        // optional
  readonly createdAt: Date; // readonly
}

// type — هر چیزی، از جمله union

type ID = string | number;
type Status = "pending" | "active" | "done";

interface Admin extends User {
  role: "admin";
  permissions: string[];
}
```

## Union و Narrowing

```ts
function formatId(id: string | number): string {
  // type narrowing
  if (typeof id === "string") {
    return `ID: ${id.toUpperCase()}`;
  }
  return `ID: #${id}`;
}

// discriminated union

type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function handle(result: Result<number>) {
  if (result.ok) {
    console.log(result.data); // TypeScript می‌داند data هست
  } else {
    console.log(result.error);
  }
}
```

## Generic‌ها

```ts
function identity<T>(value: T): T {
  return value;
}

identity<string>("hello");  // "hello"
identity<number>(42);       // 42

// generic با constraint
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}

getLength("hello");  // 5
getLength([1, 2, 3]); // 3
```

## enum و as const

```ts
// enum — مانند C-style

enum Status {
  Pending = "pending",
  Active = "active",
  Done = "done",
}

// as const — literal types بدون enum
type Status2 = "pending" | "active" | "done";
const STATUS = {
  PENDING: "pending",
  ACTIVE: "active",
  DONE: "done",
} as const;
```

## Type Guards

```ts
interface Dog { bark(): void }
interface Cat { meow(): void }

function isDog(animal: Dog | Cat): animal is Dog {
  return "bark" in animal;
}

function makeSound(animal: Dog | Cat) {
  if (isDog(animal)) {
    animal.bark();  // TypeScript می‌داند Dog است
  } else {
    animal.meow();
  }
}
```

## tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "outDir": "dist",
    "declaration": true
  },
  "include": ["src"]
}
```

## کد جلسه

`src/types.ts` — تایپ‌های پایه و interface
`src/generics.ts` — generic functions
`src/narrowing.ts` — type narrowing و guards

```bash
node src/types.ts
node src/generics.ts
node src/narrowing.ts
```

> Node.js 22.6+ می‌تواند `.ts` را با type stripping اجرا کند (بدون enum، namespace و parameter properties). برای پروژه‌های واقعی از `tsc` یا `tsx` استفاده کنید.

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `Type 'X' is not assignable to type 'Y'` | تایپ اشتباه | type annotation را چک کنید |
| `Property 'x' does not exist` | property در interface نیست | interface را extend کنید یا optional کنید |
| `Cannot find module` | import path اشتباه | `moduleResolution` را چک کنید |

## جمع‌بندی

- TypeScript برای پروژه‌های بزرگ Electron ضروری است
- `interface` برای object shape، `type` برای union/complex
- Generic‌ها برای reusable code
- Type narrowing برای union types
- جلسه بعد: Async/Await
