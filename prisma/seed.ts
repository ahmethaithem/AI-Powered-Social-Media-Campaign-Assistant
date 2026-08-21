import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { demoUser } from "../lib/demo-data";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash(demoUser.password, 12);

  await prisma.user.upsert({
    where: { email: demoUser.email },
    update: {
      name: demoUser.name,
      passwordHash,
    },
    create: {
      name: demoUser.name,
      email: demoUser.email,
      passwordHash,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
