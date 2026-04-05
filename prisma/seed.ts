import "dotenv/config";
import { PrismaClient } from '../src/generated/prisma';
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await hash("Admin123!", 12);

  await prisma.admin.upsert({
    where: { email: "admin@lomrah.com" },
    update: {},
    create: {
      email: "admin@lomrah.com",
      password,
    },
  });

  console.log("✓ Seeded admin: admin@lomrah.com");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
