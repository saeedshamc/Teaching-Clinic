import { getRecipe, getRecipes } from "@/lib/recipes";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const recipes = await getRecipes();
  return recipes.map((r) => ({ id: String(r.id) }));
}

export default async function RecipePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const recipe = await getRecipe(Number(id));
  if (!recipe) notFound();

  return (
    <main className="container" style={{ maxWidth: "700px" }}>
      <h1>{recipe.title}</h1>
      <p style={{ color: "#d97706" }}>⏱ {recipe.time} دقیقه • {recipe.servings} نفر • {recipe.category}</p>
      <h2 style={{ marginTop: "1.5rem" }}>مواد لازم</h2>
      <ul style={{ margin: ".8rem 0", paddingRight: "1.5rem", lineHeight: 2 }}>{recipe.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
      <h2>طرز تهیه</h2>
      <ol style={{ margin: ".8rem 0", paddingRight: "1.5rem", lineHeight: 2 }}>{recipe.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
    </main>
  );
}
