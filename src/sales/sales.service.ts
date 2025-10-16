import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SalesService {
  constructor(private prisma: PrismaService) {}

  async createSale(productId: number, quantitySold: number) {
    return this.prisma.sale.create({
      data: {
        productId,
        quantitySold,
      },
      include: {
        product: true,
      },
    });
  }

  async getAllSales() {
    return this.prisma.sale.findMany({
      include: {
        product: true,
      },
      orderBy: {
        soldAt: 'desc',
      },
    });
  }

  async getSalesByProduct(productId: number) {
    return this.prisma.sale.findMany({
      where: {
        productId,
      },
      include: {
        product: true,
      },
      orderBy: {
        soldAt: 'desc',
      },
    });
  }
}
