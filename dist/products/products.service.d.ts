import { Model } from 'mongoose';
import { Product } from '../schemas/product.schema';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import 'multer';
export declare class ProductsService {
    private productModel;
    private cloudinary;
    constructor(productModel: Model<Product>, cloudinary: CloudinaryService);
    create(createProductDto: any, file?: Express.Multer.File): Promise<Product>;
    findAll(): Promise<Product[]>;
    findOne(id: string): Promise<Product>;
    update(id: string, updateProductDto: any, file?: Express.Multer.File): Promise<Product>;
    remove(id: string): Promise<Product>;
}
