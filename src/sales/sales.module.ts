import { Module } from '@nestjs/common';
import { SalesService } from './sales.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [SalesService],
  exports: [SalesService],
})
export class SalesModule {}
