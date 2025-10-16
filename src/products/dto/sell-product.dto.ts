import { IsNumber, IsPositive } from 'class-validator';

export class SellProductDto {
  @IsNumber()
  @IsPositive({ message: 'Sold quantity must be a positive number' })
  soldQuantity: number;
}
