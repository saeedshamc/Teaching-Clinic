import { Counter, UserListClient, ExpensiveList } from "../src/hooks";

export default function Page() {
  return (
    <main>
      <Counter />
      <UserListClient />
      <ExpensiveList items={[3, 1, 4, 1, 5, 9]} />
    </main>
  );
}
