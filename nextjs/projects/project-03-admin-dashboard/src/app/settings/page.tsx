import Sidebar from "../../components/Sidebar";
import SettingsForm from "./settings-form";

export default function SettingsPage() {
  return (
    <div className="shell">
      <Sidebar />
      <main className="main">
        <h2 style={{ marginBottom: "1.5rem" }}>تنظیمات</h2>
        <SettingsForm />
      </main>
    </div>
  );
}
