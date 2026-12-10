import { getRecipes } from "@/lib/recipes";
import RecipeBrowser from "./recipe-browser";

export const revalidate = 3600;

export default async function Home() {
  const recipes = await getRecipes();
  return (
    <main className="container">
      <header><h1>دستور پخت</h1><p style={{ color: "#92400e", marginTop: ".5rem" }}>دستورهای tested و خوشمزه</p></header>
      <RecipeBrowser recipes={recipes} />
    </main>
  );
}
