import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  ValidationPipe,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { SellProductDto } from './dto/sell-product.dto';
import { IncreaseStockDto } from './dto/increase-stock.dto';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.guard';
import { UserRole } from '@prisma/client';
import { Category } from '@prisma/client';

@Controller('products')
@UseGuards(RolesGuard)
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @Roles(UserRole.ADMIN)
  create(@Body(ValidationPipe) createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Get('drinks')
  findDrinks() {
    return this.productsService.findByCategory(Category.DRINK);
  }

  @Get('foods')
  findFoods() {
    return this.productsService.findByCategory(Category.FOOD);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateProductDto: UpdateProductDto,
  ) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.remove(id);
  }

  @Patch(':id/sell')
  @Roles(UserRole.ADMIN, UserRole.WORKER)
  sell(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) sellProductDto: SellProductDto,
  ) {
    return this.productsService.sell(id, sellProductDto);
  }

  @Patch(':id/increase-stock')
  @Roles(UserRole.ADMIN)
  increaseStock(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) increaseStockDto: IncreaseStockDto,
  ) {
    return this.productsService.increaseStock(
      id,
      increaseStockDto.increaseAmount,
    );
  }
}
