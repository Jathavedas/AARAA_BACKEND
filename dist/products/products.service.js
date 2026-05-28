"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const product_schema_1 = require("../schemas/product.schema");
const cloudinary_service_1 = require("../cloudinary/cloudinary.service");
require("multer");
let ProductsService = class ProductsService {
    productModel;
    cloudinary;
    constructor(productModel, cloudinary) {
        this.productModel = productModel;
        this.cloudinary = cloudinary;
    }
    async create(createProductDto, file) {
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
    async findAll() {
        return this.productModel.find().exec();
    }
    async findOne(id) {
        const product = await this.productModel.findById(id).exec();
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return product;
    }
    async update(id, updateProductDto, file) {
        const product = await this.productModel.findById(id).exec();
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        if (file) {
            const uploadResult = await this.cloudinary.uploadImage(file);
            updateProductDto.images = [uploadResult.secure_url];
            if (product.images && product.images.length > 0) {
                const urlParts = product.images[0].split('/');
                const filename = urlParts[urlParts.length - 1];
                const publicId = 'aaraa-design/' + filename.split('.')[0];
                try {
                    await this.cloudinary.deleteImage(publicId);
                }
                catch (e) {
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
        if (!updatedProduct)
            throw new common_1.NotFoundException('Product not found');
        return updatedProduct;
    }
    async remove(id) {
        const deletedProduct = await this.productModel.findByIdAndDelete(id).exec();
        if (!deletedProduct)
            throw new common_1.NotFoundException('Product not found');
        if (deletedProduct.images && deletedProduct.images.length > 0) {
            const urlParts = deletedProduct.images[0].split('/');
            const filename = urlParts[urlParts.length - 1];
            const publicId = 'aaraa-design/' + filename.split('.')[0];
            try {
                await this.cloudinary.deleteImage(publicId);
            }
            catch (e) {
                console.error('Failed to delete image from Cloudinary', e);
            }
        }
        return deletedProduct;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        cloudinary_service_1.CloudinaryService])
], ProductsService);
//# sourceMappingURL=products.service.js.map