import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Enquiry extends Document {
  @Prop({ required: true })
  customerName: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  phone: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Product', required: true })
  productId: string;

  @Prop({ required: true })
  selectedSize: string;

  @Prop({ required: true })
  selectedQuantity: number;

  @Prop({ default: 'Pending' })
  status: string; // e.g., 'Pending', 'Contacted', 'Closed'
}

export const EnquirySchema = SchemaFactory.createForClass(Enquiry);
