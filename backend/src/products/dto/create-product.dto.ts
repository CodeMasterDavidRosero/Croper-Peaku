import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Teclado mecánico' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Switches rojos, retroiluminado RGB' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 89.99 })
  @IsNumber()
  @IsPositive()
  @Type(() => Number)
  price: number;

  @ApiProperty({ example: 25 })
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  stock: number;
}
