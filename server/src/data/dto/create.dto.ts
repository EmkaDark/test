import { IsString, IsNumber, IsDateString, IsNotEmpty } from 'class-validator';

export class CreateRecordDTO {
  @IsString({ message: 'Название должно быть строкой' })
  @IsNotEmpty({ message: 'Название не может быть пустым' })
  name!: string;

  @IsNumber({}, { message: 'Объем должен быть числом' })
  @IsNotEmpty({ message: 'Объем не может быть пустым' })
  volume!: number;

  @IsDateString({}, { message: 'Неверный формат даты' })
  @IsNotEmpty({ message: 'Дата не может быть пустой' })
  date!: string;

  @IsString({ message: 'ФИО должно быть строкой' })
  @IsNotEmpty({ message: 'ФИО не может быть пустым' })
  initials!: string;
}
