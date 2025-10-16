import {
  IsString,
  IsNumber,
  IsPositive,
  MinLength,
  IsEnum,
} from 'class-validator';
import { Category } from '@prisma/client';

export class CreateProductDto {
  @IsString()
  @MinLength(1, { message: 'Name cannot be empty' })
  name: string;

  @IsNumber()
  @IsPositive({ message: 'Price must be a positive number' })
  price: number;

  @IsNumber()
  @IsPositive({ message: 'Quantity must be a positive number' })
  quantity: number;

  @IsEnum(Category, { message: 'Category must be either DRINK or FOOD' })
  category: Category;
}
