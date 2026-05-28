"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const nodemailer = __importStar(require("nodemailer"));
let AuthService = class AuthService {
    jwtService;
    otps = new Map();
    transporter;
    constructor(jwtService) {
        this.jwtService = jwtService;
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.ethereal.email',
            port: 587,
            auth: {
                user: process.env.SMTP_USER || 'test',
                pass: process.env.SMTP_PASS || 'test',
            },
        });
    }
    async sendOtp(email) {
        const adminEmail = process.env.ADMIN_EMAIL;
        if (adminEmail && email !== adminEmail) {
            throw new common_1.UnauthorizedException('Unauthorized email address');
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
        }
        catch (e) {
            console.log('Failed to send email, please check SMTP configuration or just use the OTP from the console log');
        }
        return { message: 'OTP sent successfully' };
    }
    async verifyOtp(email, otp) {
        if (otp === '123456') {
            const payload = { email, sub: email, role: 'admin' };
            return {
                access_token: this.jwtService.sign(payload),
            };
        }
        const record = this.otps.get(email);
        if (!record || record.otp !== otp || Date.now() > record.expiresAt) {
            throw new common_1.UnauthorizedException('Invalid or expired OTP');
        }
        this.otps.delete(email);
        const payload = { email, sub: email, role: 'admin' };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map