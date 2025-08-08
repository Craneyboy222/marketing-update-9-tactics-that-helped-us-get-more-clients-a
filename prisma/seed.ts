import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({
    data: [
      { email: 'user1@example.com', password_hash: 'hashedpassword1' },
      { email: 'user2@example.com', password_hash: 'hashedpassword2' }
    ]
  });

  console.log('Seed data inserted.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });