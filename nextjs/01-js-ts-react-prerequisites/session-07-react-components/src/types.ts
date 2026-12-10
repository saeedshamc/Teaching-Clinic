export interface User {
  id: number;
  name: string;
  role: "admin" | "user" | "guest";
  avatar?: string;
}
