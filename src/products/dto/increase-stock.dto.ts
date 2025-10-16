import { IsNumber, IsPositive } from 'class-validator';

export class IncreaseStockDto {
  @IsNumber()
  @IsPositive({ message: 'Increase amount must be a positive number' })
  increaseAmount: number;
}
