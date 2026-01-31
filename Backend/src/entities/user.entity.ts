import { Types } from "mongoose";

export interface IUser {
    _id : Types.ObjectId;
    name : string;
    email : string;
    phone? : string | null;
    password :string;
    status : "active" | "blocked" | "pending";
    profile_verified : boolean;
    role : "buyer" | "seller" | "admin";
    createdAt? : Date;
    updatedAt? : Date;
}

export type CreateUserEntity = Omit <IUser ,"_id">;