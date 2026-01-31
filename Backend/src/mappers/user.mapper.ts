import { UserResponseDTO } from "../dto/user/user-response.dto";

import { IUser } from "../entities/user.entity";

export class UserMapper {
    static toResponse(user : IUser) : UserResponseDTO {
        return {
            id : user._id.toString(),
            name : user.name,
            email : user.email,
            phone : user.phone || "",
            status : user.status,
            role : user.role,
            profile_verified : user.profile_verified,
        };
    }
}