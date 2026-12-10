import { users } from "@/lib/data";
import UserTable from "../user-table";
import Sidebar from "@/components/Sidebar";

export const revalidate = 60;

export default function UsersPage() {
  return (
    <div className="shell">
      <Sidebar />
      <main className="main">
        <h2 style={{ marginBottom: "1.5rem" }}>مدیریت کاربران</h2>
        <div className="panel">
          <UserTable users={users} />
        </div>
      </main>
    </div>
  );
}
