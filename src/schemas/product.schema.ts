import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ _id: false })
export class ProductVariant {
  @Prop({ required: true })
  size: string; // e.g., 'S', 'M', 'L', 'XL'

  @Prop({ required: true })
  quantity: number;
}

@Schema({ timestamps: true })
export class Product extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  category: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true, type: [SchemaFactory.createForClass(ProductVariant)] })
  variants: ProductVariant[];

  @Prop({ required: true, type: [String] })
  images: string[];
}

export const ProductSchema = SchemaFactory.createForClass(Product);
