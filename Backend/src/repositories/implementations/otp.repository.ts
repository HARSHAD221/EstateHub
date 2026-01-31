import Otp from "../../models/otp.model";

import { Types } from "mongoose";

export class OtpRepository {
    async createOtp(userId : Types.ObjectId, otp : string ,expiresAt : Date) {
        return Otp.create({
            userId,
            otp,
            expiresAt
        });
    };

    async findLatestByUserId(userId : Types.ObjectId){
        return Otp.findOne({
            userId,
            isUsed : false,
            expiresAt : {$gt : new Date ()}
        }).sort({createdAt : -1})
    };

    async incrementAttempts(otpId : Types.ObjectId){
        return Otp.findByIdAndUpdate(
            otpId,
            {$inc : {attempts : 1}},
            {new : true}
        )
    };

    async markAsUsed(otpId : Types.ObjectId){
        return Otp.findByIdAndUpdate(
            otpId,
            {isUsed : true},
            {new : true}
        )
    };

}