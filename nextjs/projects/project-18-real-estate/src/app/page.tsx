import { getProperties } from "@/lib/properties";
import PropertyList from "./property-list";

export const revalidate = 300;

export default async function Home() {
  const properties = await getProperties();
  return (
    <main className="container">
      <h1>🏠 آگهی املاک</h1>
      <PropertyList properties={properties} />
    </main>
  );
}
