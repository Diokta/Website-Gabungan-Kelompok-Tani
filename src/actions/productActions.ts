'use server';

import { prisma } from '@/lib/prisma';

export async function getProducts(status = 'APPROVED') {
  try {
    const products = await prisma.product.findMany({
      where: {
        status: status,
      },
      include: {
        poktan: {
          select: {
            nama_poktan: true,
            lokasi: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    return products;
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return [];
  }
}

export async function getProductById(id: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        poktan: true
      }
    });
    return product;
  } catch (error) {
    console.error('Failed to fetch product:', error);
    return null;
  }
}
