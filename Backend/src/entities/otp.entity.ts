import { Types } from "mongoose";

export interface IOtp {
    _id : Types.ObjectId;
    userId : Types.ObjectId;
    otp : string;
    expiresAt : Date;
    attempts : number;
    isUsed : boolean;
    createdAt? : Date;
    updatedAt? : Date;
}

export type CreateOtpEntity = Omit <IOtp,"_id" | "attempts" | 
                      "isUsed" | "createdAt" | "updatedAt">;