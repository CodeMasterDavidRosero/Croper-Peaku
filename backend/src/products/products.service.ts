import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductResponseDto } from './dto/product-response.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product, ProductDocument } from './schemas/product.schema';

export interface FindAllInput {
  page: number;
  limit: number;
}

export interface PaginatedProductsResult {
  items: ProductResponseDto[];
  meta: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
  };
}

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
  ) {}

  async create(dto: CreateProductDto): Promise<ProductResponseDto> {
    const created = new this.productModel(dto);
    const product = await created.save();
    return this.toResponse(product);
  }

  async findAll(input: FindAllInput): Promise<PaginatedProductsResult> {
    const { page, limit } = input;
    const skip = (page - 1) * limit;

    const totalBefore = await this.productModel.countDocuments().exec();
    if (totalBefore === 0) {
      await this.productModel.insertMany([
        {
          name: 'Kit Herramientas Agrícolas',
          description: 'Pala, azadón y guantes resistentes al agua',
          price: 89.9,
          stock: 25,
        },
        {
          name: 'Fertilizante Orgánico 20kg',
          description: 'Mejora suelo y retención de agua',
          price: 45.5,
          stock: 60,
        },
        {
          name: 'Sistema de Riego por Goteo',
          description: 'Kit 50m con goteros regulables',
          price: 120,
          stock: 15,
        },
      ]);
    }

    const [docs, totalItems] = await Promise.all([
      this.productModel
        .find()
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.productModel.countDocuments().exec(),
    ]);

    const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / limit);

    return {
      items: docs.map((doc) => this.toResponse(doc)),
      meta: {
        page,
        limit,
        totalItems,
        totalPages,
      },
    };
  }

  async findOne(id: string): Promise<ProductResponseDto> {
    this.ensureValidId(id);
    const product = await this.productModel.findById(id).exec();

    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }

    return this.toResponse(product);
  }

  async update(id: string, dto: UpdateProductDto): Promise<ProductResponseDto> {
    this.ensureValidId(id);
    const product = await this.productModel
      .findByIdAndUpdate(id, dto, { new: true, runValidators: true })
      .exec();

    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }

    return this.toResponse(product);
  }

  async remove(id: string): Promise<ProductResponseDto> {
    this.ensureValidId(id);
    const product = await this.productModel.findByIdAndDelete(id).exec();

    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }

    return this.toResponse(product);
  }

  private ensureValidId(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Identificador de producto inválido');
    }
  }

  private toResponse(doc: ProductDocument): ProductResponseDto {
    const createdAtValue = doc.get('createdAt');
    const updatedAtValue = doc.get('updatedAt');

    const createdAt =
      createdAtValue instanceof Date
        ? createdAtValue
        : new Date(createdAtValue ?? Date.now());

    const updatedAt =
      updatedAtValue instanceof Date
        ? updatedAtValue
        : new Date(updatedAtValue ?? Date.now());

    return {
      id: String(doc._id),
      name: doc.name,
      description: doc.description,
      price: doc.price,
      stock: doc.stock,
      createdAt: createdAt.toISOString(),
      updatedAt: updatedAt.toISOString(),
    };
  }
}
