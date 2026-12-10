export interface Recipe {
  id: number;
  title: string;
  category: string;
  time: number;
  servings: number;
  calories: number;
  protein: number;
  ingredients: { item: string; amount: number; unit: string }[];
  steps: string[];
}

export const recipes: Recipe[] = [
  {
    id: 1, title: "قورمه‌سبزی", category: "خورش", time: 90, servings: 4, calories: 450, protein: 28,
    ingredients: [
      { item: "گوشت گوسفندی", amount: 500, unit: "گرم" },
      { item: "لوبیا قرمز", amount: 200, unit: "گرم" },
      { item: "سیب‌زمینی", amount: 3, unit: "عدد" },
      { item: "بادمجان", amount: 2, unit: "عدد" },
      { item: "لپه", amount: 100, unit: "گرم" },
    ],
    steps: ["گوشت را با پیاز تفت دهید", "آب اضافه کنید و بپزید", "سبزیجات را اضافه کنید", "۲ ساعت بپزید"],
  },
  {
    id: 2, title: "چلوکباب", category: "کباب", time: 60, servings: 2, calories: 680, protein: 45,
    ingredients: [
      { item: "برنج", amount: 300, unit: "گرم" },
      { item: "گوشت", amount: 400, unit: "گرم" },
      { item: "پیاز", amount: 2, unit: "عدد" },
      { item: "زعفران", amount: 1, unit: "قاشق چای‌خوری" },
    ],
    steps: ["برنج را بپزید", "کباب را آماده کنید", "کباب را کباب کنید", "سرو کنید"],
  },
  {
    id: 3, title: "فسنجان", category: "خورش", time: 120, servings: 4, calories: 520, protein: 32,
    ingredients: [
      { item: "مرغ", amount: 1, unit: "عدد" },
      { item: "آب‌غوره", amount: 2, unit: "لیوان" },
      { item: "پیاز", amount: 2, unit: "عدد" },
      { item: "گردو", amount: 200, unit: "گرم" },
    ],
    steps: ["آب‌غوره را بجوشانید", "مرغ را بپزید", "سس را آماده کنید", "سرو کنید"],
  },
  {
    id: 4, title: "شیرینی حلوا", category: "دسر", time: 45, servings: 6, calories: 380, protein: 5,
    ingredients: [
      { item: "آرد", amount: 300, unit: "گرم" },
      { item: "روغن", amount: 200, unit: "گرم" },
      { item: "شکر", amount: 250, unit: "گرم" },
      { item: "زعفران", amount: 1, unit: "قاشق چای‌خوری" },
    ],
    steps: ["آرد را سرخ کنید", "شربت را آماده کنید", "هم بزنید تا غلیظ شود", "در قالب بریزید"],
  },
  {
    id: 5, title: "آش رشته", category: "سوپ", time: 75, servings: 6, calories: 320, protein: 15,
    ingredients: [
      { item: "رشته", amount: 250, unit: "گرم" },
      { item: "سبزی", amount: 300, unit: "گرم" },
      { item: "عدس", amount: 150, unit: "گرم" },
      { item: "نعنا", amount: 2, unit: "قاشق" },
    ],
    steps: ["عدس را بپزید", "رشته را اضافه کنید", "نعنا داغ کنید", "سرو کنید"],
  },
  {
    id: 6, title: "کوفته تبریزی", category: "غذای اصلی", time: 50, servings: 4, calories: 420, protein: 30,
    ingredients: [
      { item: "گوشت چرخ‌کرده", amount: 500, unit: "گرم" },
      { item: "برنج", amount: 150, unit: "گرم" },
      { item: "پیاز", amount: 1, unit: "عدد" },
      { item: "لبل", amount: 2, unit: "عدد" },
    ],
    steps: ["مواد را مخلوط کنید", "کوفته‌ها را شکل دهید", "در سس بپزید"],
  },
];

export const categories = ["همه", ...new Set(recipes.map((r) => r.category))];
export async function getRecipes(): Promise<Recipe[]> { return recipes; }
export async function getRecipe(id: number): Promise<Recipe | undefined> { return recipes.find((r) => r.id === id); }
export async function getRecipesByCategory(cat: string): Promise<Recipe[]> { return recipes.filter((r) => r.category === cat); }
