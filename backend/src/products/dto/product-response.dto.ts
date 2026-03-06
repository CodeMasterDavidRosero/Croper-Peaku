import { ApiProperty } from '@nestjs/swagger';

export class ProductResponseDto {
  @ApiProperty({ example: '65f3f2444c8a0f0012a3b567' })
  id: string;

  @ApiProperty({ example: 'Teclado mecánico' })
  name: string;

  @ApiProperty({ example: 'Switches rojos, retroiluminado RGB' })
  description: string;

  @ApiProperty({ example: 89.99 })
  price: number;

  @ApiProperty({ example: 25 })
  stock: number;

  @ApiProperty({ example: '2026-03-05T20:15:00.000Z' })
  createdAt: string;

  @ApiProperty({ example: '2026-03-05T20:15:00.000Z' })
  updatedAt: string;
}
