import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Record } from './entity/data.entity';
import { Repository } from 'typeorm';
import { CreateRecordDTO } from './dto/create.dto';

@Injectable()
export class DataService {
  constructor(
    @InjectRepository(Record) private recordRepository: Repository<Record>,
  ) {}

  async getData() {
    const data = await this.recordRepository.find();
    return data;
  }

  async createData(dto: CreateRecordDTO) {
    console.log(dto);
    const data = await this.recordRepository.save(dto);

    return data;
  }
}
