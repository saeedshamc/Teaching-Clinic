import { describe, it, expect } from "vitest";

export function add(a: number, b: number): number {
  return a + b;
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

describe("utils", () => {
  it("adds numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("formats price", () => {
    expect(formatPrice(19.99)).toBe("$19.99");
  });

  it("slugifies text", () => {
    expect(slugify("Hello World!")).toBe("hello-world");
  });
});
