import { Body, Controller, Get, Post } from '@nestjs/common';
import { DataService } from './data.service';
import { CreateRecordDTO } from './dto/create.dto';

@Controller('data')
export class DataController {
  constructor(private readonly dataService: DataService) {}

  @Get()
  async getData() {
    return this.dataService.getData();
  }

  @Post()
  async postDate(@Body() dto: CreateRecordDTO) {
    return this.dataService.createData(dto);
  }
}
