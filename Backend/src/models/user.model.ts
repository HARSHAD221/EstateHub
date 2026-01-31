import mongoose, {Document, Schema } from "mongoose";

import { IUser } from "../entities/user.entity";

export interface UserDocument extends IUser,Document{};

const userSchema = new Schema<UserDocument>({
    name : {
        type : String,
        required : true,
        trim : true,
        minlength : 2,
    },
    email : {
        type : String,
        required : true,
        unique : true,
        lowercase : true,
        trim : true,
    },
    phone : {
        type : String,
        trim : true,
    },
    password : {
        type : String,
        required : true,
        minlength : 6,
        select : false,
    },
    role : {
        type : String,
        enum : ["buyer","seller","admin"],
        default : "buyer",
    },
    status : {
        type : String,
        enum : ["pending","active","blocked"],
        default : "active",
    },
    profile_verified : {
        type : Boolean,
        default : false,
    },
},
    {
        timestamps : true,
        versionKey : false,
    }
)

const User = mongoose.model<UserDocument>('User',userSchema);

export default User;