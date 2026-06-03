'use server';

import { prisma } from '@/lib/prisma';

export async function getPoktanStats(poktanId: string) {
  try {
    const products = await prisma.product.count({
      where: {
        poktanId,
        status: 'APPROVED'
      }
    });

    const items = await prisma.orderItem.findMany({
      where: {
        product: {
          poktanId
        },
        order: {
          status: 'SELESAI'
        }
      }
    });

    const totalTerjual = items.reduce((acc, item) => acc + item.kuantitas, 0);
    const omset = items.reduce((acc, item) => acc + (item.kuantitas * item.harga_saat_beli), 0);

    return {
      totalProducts: products,
      totalTerjual,
      omset
    };
  } catch (error) {
    console.error('Failed to fetch stats:', error);
    return {
      totalProducts: 0,
      totalTerjual: 0,
      omset: 0
    };
  }
}
