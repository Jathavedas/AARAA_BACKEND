import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private jwtService;
    private otps;
    private transporter;
    constructor(jwtService: JwtService);
    sendOtp(email: string): Promise<{
        message: string;
    }>;
    verifyOtp(email: string, otp: string): Promise<{
        access_token: string;
    }>;
}
