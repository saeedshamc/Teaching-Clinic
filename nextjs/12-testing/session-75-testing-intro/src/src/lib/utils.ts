export function add(a: number, b: number): number {
  return a + b;
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
