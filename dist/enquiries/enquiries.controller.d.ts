import { EnquiriesService } from './enquiries.service';
export declare class EnquiriesController {
    private readonly enquiriesService;
    constructor(enquiriesService: EnquiriesService);
    create(createEnquiryDto: any): Promise<import("../schemas/enquiry.schema").Enquiry>;
    findAll(): Promise<import("../schemas/enquiry.schema").Enquiry[]>;
    findOne(id: string): Promise<import("../schemas/enquiry.schema").Enquiry>;
}
