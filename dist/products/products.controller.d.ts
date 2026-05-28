import { ProductsService } from './products.service';
import 'multer';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    create(createProductDto: any, file: Express.Multer.File): Promise<import("../schemas/product.schema").Product>;
    findAll(): Promise<import("../schemas/product.schema").Product[]>;
    findOne(id: string): Promise<import("../schemas/product.schema").Product>;
    update(id: string, updateProductDto: any, file: Express.Multer.File): Promise<import("../schemas/product.schema").Product>;
    remove(id: string): Promise<import("../schemas/product.schema").Product>;
}
