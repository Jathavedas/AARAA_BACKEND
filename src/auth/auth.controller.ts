import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

class VerifyOtpDto {
  @IsString()
  @IsNotEmpty()
  otp: string;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('send-otp')
  async sendOtp() {
    const adminEmail = process.env.ADMIN_EMAIL;
    if (!adminEmail) throw new Error('ADMIN_EMAIL not configured');
    return this.authService.sendOtp(adminEmail);
  }

  @HttpCode(HttpStatus.OK)
  @Post('verify-otp')
  async verifyOtp(@Body() body: VerifyOtpDto) {
    const adminEmail = process.env.ADMIN_EMAIL;
    if (!adminEmail) throw new Error('ADMIN_EMAIL not configured');
    return this.authService.verifyOtp(adminEmail, body.otp);
  }
}
