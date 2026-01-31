import mongoose,{Schema, Types ,Document} from "mongoose";

import {IOtp} from "../entities/otp.entity";

export interface OtpDocument extends IOtp,Document{};

const otpSchema = new Schema <OtpDocument>({
    userId : {
        type : Types.ObjectId,
        ref : "User",
        required : true,
        index : true,
    }, 
     otp : {
        type : String,
        required : true
    },
    expiresAt : {
        type : Date,
        required : true,
        expires : 0,
    },
    attempts : {
        type : Number,
        default : 0,
    },
    isUsed : {
        type : Boolean,
        default : false
    }
},
    {
    timestamps : true,
    versionKey : false
   }
);

otpSchema.index({userId : 1,otp : 1});

const Otp = mongoose.model<OtpDocument>('Otp',otpSchema);

export default Otp;