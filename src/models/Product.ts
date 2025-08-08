/* Product model */

import prisma from '../lib/database';

// Note: The specification did not mention Products, this is a placeholder for an example model.

export const getProductById = async (id: number) => {
  return await prisma.product.findUnique({ where: { id } });
};

export const createProduct = async (name: string, price: number) => {
  return await prisma.product.create({
    data: {
      name,
      price,
    },
  });
};