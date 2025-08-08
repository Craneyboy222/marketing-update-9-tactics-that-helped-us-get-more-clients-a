/* User model */

import prisma from '../lib/database';

export const getUserById = async (id: number) => {
  return await prisma.user.findUnique({ where: { id } });
};

export const createUser = async (email: string, password: string) => {
  return await prisma.user.create({
    data: {
      email,
      password,
    },
  });
};