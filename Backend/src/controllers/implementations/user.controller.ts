import { Request,Response,NextFunction } from "express";
import logger from "../../utils/logger.util";
import { UserService } from "../../services/implementations/user.service";
import { UserMapper } from "../../mappers/user.mapper";
import { CreateUserDTO } from "../../dto/user/create-user-request.dto";
import { HTTP_STATUS } from "../../constants/http-status.constants";

const userService = new UserService();

export class UserController {
    async createUser(req : Request, res : Response, next : NextFunction){
        try {
            const userData = req.body as CreateUserDTO;
           
            const user = await userService.createUser(userData);

            const response = UserMapper.toResponse(user);
            
           logger.info({
            message : "User created successfully",
            userId : response.id,
            email : response.email,
           });

            res.status(HTTP_STATUS.CREATED).json({
                success : true,
                data : response,
            });
        } catch (error) {
            next(error)
        }
    }
}