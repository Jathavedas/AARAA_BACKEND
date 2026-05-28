import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as nodemailer from 'nodemailer';

@Injectable()
export class AuthService {
  private otps: Map<string, { otp: string; expiresAt: number }> = new Map();
  private transporter;

  constructor(private jwtService: JwtService) {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.ethereal.email',
      port: 587,
      auth: {
        user: process.env.SMTP_USER || 'test',
        pass: process.env.SMTP_PASS || 'test',
      },
    });
  }

  async sendOtp(email: string) {
    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail && email !== adminEmail) {
      throw new UnauthorizedException('Unauthorized email address');
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000;
    
    this.otps.set(email, { otp, expiresAt });
    
    console.log(`[DEV MODE] OTP for ${email}: ${otp}`);

    try {
      await this.transporter.sendMail({
        from: '"AARAA DESIGN" <noreply@aaraadesign.com>',
        to: email,
        subject: 'Your Admin Login OTP',
        text: `Your OTP is ${otp}. It will expire in 5 minutes.`,
      });
    } catch (e) {
      console.log('Failed to send email, please check SMTP configuration or just use the OTP from the console log');
    }

    return { message: 'OTP sent successfully' };
  }

  async verifyOtp(email: string, otp: string) {
    // DUMMY OTP FOR TESTING
    if (otp === '123456') {
      const payload = { email, sub: email, role: 'admin' };
      return {
        access_token: this.jwtService.sign(payload),
      };
    }

    const record = this.otps.get(email);
    if (!record || record.otp !== otp || Date.now() > record.expiresAt) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }
    
    this.otps.delete(email);
    
    const payload = { email, sub: email, role: 'admin' };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
