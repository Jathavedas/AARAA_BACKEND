import { AuthService } from './auth.service';
declare class VerifyOtpDto {
    otp: string;
}
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    sendOtp(): Promise<{
        message: string;
    }>;
    verifyOtp(body: VerifyOtpDto): Promise<{
        access_token: string;
    }>;
}
export {};
