import { UserRepository } from "../../repositories/implementations/user.repository";

import { hashPassword } from "../../utils/password.util";

import { CreateUserDTO } from "../../dto/user/create-user-request.dto";

import { CreateUserEntity } from "../../entities/user.entity";

const userRepository = new UserRepository();

export class UserService {
    async createUser (data : CreateUserDTO) {
        const existingUser = await userRepository.findByEmail(data.email);

        if(existingUser){
            throw new Error('User already exists');
        };
  
        const hashedPassword = await hashPassword(data.password);

        const userData : CreateUserEntity = {
            name : data.name,
            email : data.email,
            phone : data.phone,
            password : hashedPassword,
            role : "buyer",
            status : "pending",
            profile_verified : false,
        };

        const user = await userRepository.create(userData);

        return user;
    }
}