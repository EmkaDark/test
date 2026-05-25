import { Module } from '@nestjs/common';
import { DataService } from './data.service';
import { DataController } from './data.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Record } from './entity/data.entity';

@Module({
  controllers: [DataController],
  providers: [DataService],
  imports: [TypeOrmModule.forFeature([Record])],
})
export class DataModule {}
