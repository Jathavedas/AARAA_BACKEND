import { Model } from 'mongoose';
import { Enquiry } from '../schemas/enquiry.schema';
export declare class EnquiriesService {
    private enquiryModel;
    constructor(enquiryModel: Model<Enquiry>);
    create(createEnquiryDto: any): Promise<Enquiry>;
    findAll(): Promise<Enquiry[]>;
    findOne(id: string): Promise<Enquiry>;
}
