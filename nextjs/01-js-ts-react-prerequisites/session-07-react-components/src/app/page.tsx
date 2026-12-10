import { UserList, Card } from "../src/components";
import type { User } from "./types";

const users: User[] = [
  { id: 1, name: "Ali", role: "admin" },
  { id: 2, name: "Sara", role: "user" },
  { id: 3, name: "Reza", role: "guest" },
];

export default function Demo() {
  return (
    <main>
      <Card title="Users" footer={<small>3 total</small>}>
        <UserList users={users} />
      </Card>
      <Card title="Empty State">
        <UserList users={[]} emptyMessage="No users found" />
      </Card>
    </main>
  );
}
