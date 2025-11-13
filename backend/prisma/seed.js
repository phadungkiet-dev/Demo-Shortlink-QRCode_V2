/* Simple seed: 1 admin, 1 user */
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("P@ssw0rd123", 10);
  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      provider: "LOCAL",
      email: "admin@example.com",
      passwordHash: password,
      role: "ADMIN",
    },
  });
  await prisma.user.upsert({
    where: { email: "user@example.com" },
    update: {},
    create: {
      provider: "LOCAL",
      email: "user@example.com",
      passwordHash: password,
      role: "USER",
    },
  });
  console.log("Seeded users.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
