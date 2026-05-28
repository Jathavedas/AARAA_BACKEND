import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from '../schemas/product.schema';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import type { Express } from 'express';
import 'multer';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
    private cloudinary: CloudinaryService
  ) {}

  async create(createProductDto: any, file?: Express.Multer.File): Promise<Product> {
    if (file) {
      const uploadResult = await this.cloudinary.uploadImage(file);
      createProductDto.images = [uploadResult.secure_url];
    }
    if (typeof createProductDto.variants === 'string') {
      createProductDto.variants = JSON.parse(createProductDto.variants);
    }
    const createdProduct = new this.productModel(createProductDto);
    return createdProduct.save();
  }

  async findAll(): Promise<Product[]> {
    return this.productModel.find().exec();
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findById(id).exec();
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async update(id: string, updateProductDto: any, file?: Express.Multer.File): Promise<Product> {
    const product = await this.productModel.findById(id).exec();
    if (!product) throw new NotFoundException('Product not found');

    if (file) {
      const uploadResult = await this.cloudinary.uploadImage(file);
      updateProductDto.images = [uploadResult.secure_url];
      
      // Delete old image from cloudinary if it exists
      if (product.images && product.images.length > 0) {
        const urlParts = product.images[0].split('/');
        const filename = urlParts[urlParts.length - 1];
        const publicId = 'aaraa-design/' + filename.split('.')[0];
        try {
          await this.cloudinary.deleteImage(publicId);
        } catch (e) {
          console.error('Failed to delete old image from Cloudinary', e);
        }
      }
    }

    if (typeof updateProductDto.variants === 'string') {
      updateProductDto.variants = JSON.parse(updateProductDto.variants);
    }

    const updatedProduct = await this.productModel
      .findByIdAndUpdate(id, updateProductDto, { new: true })
      .exec();
    
    if (!updatedProduct) throw new NotFoundException('Product not found');
    return updatedProduct;
  }

  async remove(id: string): Promise<Product> {
    const deletedProduct = await this.productModel.findByIdAndDelete(id).exec();
    if (!deletedProduct) throw new NotFoundException('Product not found');

    if (deletedProduct.images && deletedProduct.images.length > 0) {
      const urlParts = deletedProduct.images[0].split('/');
      const filename = urlParts[urlParts.length - 1];
      const publicId = 'aaraa-design/' + filename.split('.')[0];
      try {
        await this.cloudinary.deleteImage(publicId);
      } catch (e) {
        console.error('Failed to delete image from Cloudinary', e);
      }
    }
    return deletedProduct;
  }
}
