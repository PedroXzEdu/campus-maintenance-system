import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocaisService } from './locais.service';
import { LocaisController } from './locais.controller';
import { Local } from './entities/local.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Local])],
  controllers: [LocaisController],
  providers: [LocaisService],
  exports: [LocaisService, TypeOrmModule],
})
export class LocaisModule {}
