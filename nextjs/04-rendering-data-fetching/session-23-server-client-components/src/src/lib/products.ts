// lib/products.ts
export interface Product {
  id: number;
  name: string;
  price: number;
}

export async function getProducts(): Promise<Product[]> {
  return [
    { id: 1, name: "Laptop", price: 999 },
    { id: 2, name: "Mouse", price: 25 },
    { id: 3, name: "Keyboard", price: 75 },
  ];
}
