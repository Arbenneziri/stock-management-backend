import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { SellProductDto } from './dto/sell-product.dto';
import { Category } from '@prisma/client';
import { SalesService } from '../sales/sales.service';

@Injectable()
export class ProductsService {
  constructor(
    private prisma: PrismaService,
    private salesService: SalesService,
  ) {}

  async create(createProductDto: CreateProductDto) {
    return this.prisma.product.create({
      data: createProductDto,
    });
  }

  async findAll() {
    return this.prisma.product.findMany();
  }

  async findByCategory(category: Category) {
    return this.prisma.product.findMany({
      where: { category },
    });
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    await this.findOne(id); // Check if product exists

    return this.prisma.product.update({
      where: { id },
      data: updateProductDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id); // Check if product exists

    return this.prisma.product.delete({
      where: { id },
    });
  }

  async sell(id: number, sellProductDto: SellProductDto) {
    const product = await this.findOne(id); // Check if product exists

    if (product.quantity < sellProductDto.soldQuantity) {
      throw new BadRequestException(
        `Insufficient quantity. Available: ${product.quantity}, Requested: ${sellProductDto.soldQuantity}`,
      );
    }

    const newQuantity = product.quantity - sellProductDto.soldQuantity;

    // Check for low stock alert
    if (newQuantity <= 30) {
      console.log(
        `⚠️ LOW STOCK ALERT: Product "${product.name}" has only ${newQuantity} units left!`,
      );
    }

    // Create sale record
    await this.salesService.createSale(id, sellProductDto.soldQuantity);

    // Update product quantity
    const updatedProduct = await this.prisma.product.update({
      where: { id },
      data: {
        quantity: newQuantity,
      },
    });

    return {
      ...updatedProduct,
      alert:
        newQuantity <= 30
          ? `Low stock alert: Only ${newQuantity} units remaining`
          : null,
    };
  }

  async increaseStock(id: number, increaseAmount: number) {
    const product = await this.findOne(id); // Check if product exists

    if (increaseAmount <= 0) {
      throw new BadRequestException('Increase amount must be positive');
    }

    return this.prisma.product.update({
      where: { id },
      data: {
        quantity: product.quantity + increaseAmount,
      },
    });
  }
}
