import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const seedUsers = async () => {
  await prisma.user.createMany({
    data: [
      { email: 'user1@example.com', password_hash: 'hashedpassword1' },
      { email: 'user2@example.com', password_hash: 'hashedpassword2' }
    ]
  });
};