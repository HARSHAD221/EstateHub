import { Types } from "mongoose";
import User,{UserDocument} from "../../models/user.model";
import { CreateUserEntity } from "../../entities/user.entity";

export class UserRepository {
    async create (data : CreateUserEntity) : Promise <UserDocument> {
         return await User.create(data);
    };

    async findByEmail (email : string) : Promise <UserDocument | null> {
        return User.findOne({email})
    };

    async findById (_id : string) : Promise <UserDocument | null> {
        return User.findById({_id})
    };

    async activateUser(userId : Types.ObjectId) : Promise <UserDocument | null> {
        return User.findByIdAndUpdate(
            userId,
            {status : "active"},
            {new : true}
        )
    }
}