import { Types } from "mongoose";
import { OtpRepository } from "../../repositories/implementations/otp.repository";
import { OTP_EXPIRY_MINUTES,OTP_MAX_ATTEMPTS } from "../../constants/otp.constants";


export class OtpService {
    constructor(private readonly otpRepository : OtpRepository){}

    async generateOtp (userId : Types.ObjectId) {
        const otp = this.generateRandomOtp();
        const expiresAt = this.calculateExpiry();

        await this.otpRepository.createOtp(
            userId,
            otp,
            expiresAt,
         );
           
         return {otp,expiresAt};
    }

    async verifyOtp(userId : Types.ObjectId,otp : string) {
        const otpRecord = await this.otpRepository.findLatestByUserId(userId);
        if(!otpRecord) throw new Error('OTP expired or not found');
        if(otpRecord.expiresAt < new Date()) throw new Error("OTP is expired");
        if(otpRecord.isUsed) throw new Error("OTP is already used.");
        if(otpRecord.attempts >= OTP_MAX_ATTEMPTS) throw new Error("OTP max attempts exceeded.")
        if(otpRecord.otp !== otp) {
            await this.otpRepository.incrementAttempts(otpRecord._id);
            throw new Error("Invalid OTP")
        }
        await this.otpRepository.markAsUsed(otpRecord._id);
        return {verified : true};
    }

    private generateRandomOtp() : string {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    private calculateExpiry() : Date {
        return new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
    }
}