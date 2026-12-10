import { redirect } from "next/navigation";
import { getAllTenants } from "@/lib/tenants";

export default function Home() {
  const tenants = getAllTenants();
  redirect(`/t/${tenants[0].id}`);
}
