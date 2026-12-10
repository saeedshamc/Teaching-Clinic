import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const users = [
  { name: "Ali", email: "ali@example.com" },
  { name: "Sara", email: "sara@example.com" },
  { name: "Reza", email: "reza@example.com" },
];

const posts = [
  { title: "First Post", content: "Hello world", published: true, authorId: 1 },
  { title: "Second Post", content: "More content", published: false, authorId: 1 },
  { title: "Third Post", content: "Another post", published: true, authorId: 2 },
];

async function main() {
  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: user,
    });
  }
  for (const post of posts) {
    await prisma.post.create({ data: post });
  }
  console.log("Seeded!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
