import { z } from "zod";

// مثال zod — در فازهای بعد عمیق می‌شود
const UserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().int().positive().optional(),
});

const result = UserSchema.safeParse({ name: "Ali", email: "ali@test.com", age: 30 });
console.log(result.success ? "Valid" : result.error.errors);
