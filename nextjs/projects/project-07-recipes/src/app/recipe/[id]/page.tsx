import { getRecipe, getRecipes } from "@/lib/recipes";
import { notFound } from "next/navigation";
import RecipeClient from "./recipe-client";

export async function generateStaticParams() {
  const recipes = await getRecipes();
  return recipes.map((r) => ({ id: String(r.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const recipe = await getRecipe(Number(id));
  return { title: recipe ? recipe.title : "دستور" };
}

export default async function RecipePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const recipe = await getRecipe(Number(id));
  if (!recipe) notFound();

  return (
    <main className="container" style={{ maxWidth: "750px" }}>
      <h1>{recipe.title}</h1>
      <p style={{ color: "#d97706" }}>⏱ {recipe.time} دقیقه • {recipe.calories} کالری • {recipe.protein}g پروتئین • {recipe.category}</p>
      <RecipeClient recipe={recipe} />

      <div className="nutrition" style={{ marginTop: "2rem", background: "#fffbeb", padding: "1rem", borderRadius: 12 }}>
        <h3>ارزش تغذیه‌ای (هر نفر)</h3>
        <p>{recipe.calories} کالری • {recipe.protein}g پروتئین</p>
      </div>
    </main>
  );
}
