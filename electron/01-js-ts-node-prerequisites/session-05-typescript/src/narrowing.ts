// جلسه ۵ — TypeScript: Type Narrowing و Guards
// اجرا: node src/narrowing.ts

// Union type
function formatValue(value: string | number | boolean): string {
  if (typeof value === "string") {
    return `String: ${value.toUpperCase()}`;
  } else if (typeof value === "number") {
    return `Number: ${value.toFixed(2)}`;
  } else {
    return `Boolean: ${value}`;
  }
}

console.log(formatValue("hello"));
console.log(formatValue(42.567));
console.log(formatValue(true));

// Discriminated union
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return (shape.base * shape.height) / 2;
  }
}

const shapes: Shape[] = [
  { kind: "circle", radius: 5 },
  { kind: "rectangle", width: 4, height: 6 },
  { kind: "triangle", base: 8, height: 3 },
];

shapes.forEach((s) => {
  console.log(`${s.kind}: area = ${area(s).toFixed(2)}`);
});

// Type guard
interface Dog {
  bark(): string;
}
interface Cat {
  meow(): string;
}

function isDog(animal: Dog | Cat): animal is Dog {
  return "bark" in animal;
}

const animals: (Dog | Cat)[] = [
  { bark: () => "Woof!" },
  { meow: () => "Meow!" },
  { bark: () => "Woof woof!" },
];

animals.forEach((animal) => {
  if (isDog(animal)) {
    console.log(animal.bark());
  } else {
    console.log(animal.meow());
  }
});

// in operator narrowing
interface Fish {
  swim(): void;
}
interface Bird {
  fly(): void;
}

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    animal.swim();
    console.log("Swimming...");
  } else {
    animal.fly();
    console.log("Flying...");
  }
}

// instanceof narrowing
class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}

class Dog2 extends Animal {
  bark() {
    return `${this.name} says Woof!`;
  }
}

class Cat2 extends Animal {
  meow() {
    return `${this.name} says Meow!`;
  }
}

function makeSound(animal: Animal) {
  if (animal instanceof Dog2) {
    console.log(animal.bark());
  } else if (animal instanceof Cat2) {
    console.log(animal.meow());
  } else {
    console.log(`${animal.name} makes a sound`);
  }
}

makeSound(new Dog2("Rex"));
makeSound(new Cat2("Whiskers"));

console.log("\nSESSION-05-NARROWING-OK");
