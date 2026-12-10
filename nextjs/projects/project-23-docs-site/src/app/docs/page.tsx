import { getPage } from "@/lib/docs";
import { redirect } from "next/navigation";

export default async function DocsIndex({ params }: { params: Promise<{ slug: string }> }) {
  const first = getPage("getting-started");
  redirect(`/docs/${first?.slug ?? "getting-started"}`);
}
