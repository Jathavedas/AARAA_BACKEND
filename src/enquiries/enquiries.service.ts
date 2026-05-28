import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Enquiry } from '../schemas/enquiry.schema';

@Injectable()
export class EnquiriesService {
  constructor(@InjectModel(Enquiry.name) private enquiryModel: Model<Enquiry>) {}

  async create(createEnquiryDto: any): Promise<Enquiry> {
    const createdEnquiry = new this.enquiryModel(createEnquiryDto);
    return createdEnquiry.save();
  }

  async findAll(): Promise<Enquiry[]> {
    return this.enquiryModel.find().populate('productId').exec();
  }

  async findOne(id: string): Promise<Enquiry> {
    const enquiry = await this.enquiryModel.findById(id).populate('productId').exec();
    if (!enquiry) throw new NotFoundException('Enquiry not found');
    return enquiry;
  }
}
