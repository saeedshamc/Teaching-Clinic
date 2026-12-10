export interface Recipe {
  id: number;
  title: string;
  category: string;
  time: number;
  servings: number;
  ingredients: string[];
  steps: string[];
}

export const recipes: Recipe[] = [
  {
    id: 1, title: "قورمه‌سبزی", category: "خورش", time: 90, servings: 4,
    ingredients: ["گوشت", "لوبیا", "سیب‌زمینی", "بادمجان", "لپه"],
    steps: ["گوشت را بپزید", "سبزیجات را اضافه کنید", "۲ ساعت بپزید"],
  },
  {
    id: 2, title: "چلوکباب", category: "کباب", time: 60, servings: 2,
    ingredients: ["برنج", "گوشت", "پیاز", "زعفران"],
    steps: ["برنج را بپزید", "کباب را کباب کنید", "سرو کنید"],
  },
  {
    id: 3, title: "فسنجان", category: "خورش", time: 120, servings: 4,
    ingredients: ["مرغ", "آب‌غوره", "پیاز", "گردو"],
    steps: ["آب‌غوره را بجوشانید", "مرغ را بپزید", "سرو کنید"],
  },
  {
    id: 4, title: "شیرینی حلوا", category: "دسر", time: 45, servings: 6,
    ingredients: ["آرد", "روغن", "شکر", "زعفران"],
    steps: ["آرد را سرخ کنید", "شربت را اضافه کنید", "هم بزنید"],
  },
  {
    id: 5, title: "آش رشته", category: "سوپ", time: 75, servings: 6,
    ingredients: ["رشته", "سبزی", "عدس", "نعنا"],
    steps: ["عدس را بپزید", "رشته را اضافه کنید", "نعنا داغ کنید"],
  },
  {
    id: 6, title: "کوفته تبریزی", category: "غذای اصلی", time: 50, servings: 4,
    ingredients: ["گوشت چرخ‌کرده", "برنج", "پیاز", "لبل"],
    steps: ["مواد را مخلوط کنید", "کوفته‌ها را شکل دهید", "بپزید"],
  },
];

export const categories = ["همه", ...new Set(recipes.map((r) => r.category))];

export async function getRecipes(): Promise<Recipe[]> { return recipes; }
export async function getRecipe(id: number): Promise<Recipe | undefined> { return recipes.find((r) => r.id === id); }
