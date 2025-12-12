import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // ensure users exist (idempotent)
  const users = [];
  for (let i = 1; i <= 5; i++) {
    const email = `user${i}@example.com`;
    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: { name: `User ${i}`, email },
    });
    users.push(user);
  }

  // ensure each user has 20 todos (create only missing ones)
  for (const user of users) {
    const existing = await prisma.todo.count({ where: { userId: user.id } });
    const toCreate = Math.max(0, 20 - existing);
    if (toCreate <= 0) continue;

    const todos = [];
    for (let i = 0; i < toCreate; i++) {
      const index = existing + i + 1;
      todos.push({
        title: `Sample todo ${user.id}-${index}`,
        completed: Math.random() < 0.3,
        userId: user.id,
      });
    }

    // createMany is faster and idempotent here since we control duplicates by counting
    await prisma.todo.createMany({ data: todos });
  }

  console.log('Seed finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
