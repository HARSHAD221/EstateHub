import { Types } from "mongoose";
import { OtpService } from "./otp.service";
import { UserRepository } from "../../repositories/implementations/user.repository";
import bcrypt from "bcrypt";
import  jwt  from "jsonwebtoken";
import { signAccessToken, verifyRefreshToken } from "../../utils/jwt.util";
import { UnauthorizedError,
        BadRequestError,
        NotfoundError,
        ForbiddenError,

 } from "../../common/errors";

export class AuthService {
    constructor(
        private readonly otpService : OtpService,
        private readonly userRepository : UserRepository
    ) {}

    async verifyUser(userId : Types.ObjectId,otp : string) {
        await this.otpService.verifyOtp(userId,otp);

        const user = await this.userRepository.activateUser(userId);

        if(!user) throw new NotfoundError("User not found");

        return {userId : user._id , status : user.status};
    };

    async login(email : string,password : string){
        const user = await this.userRepository.findByEmail(email);

        if(!user || user.status !== "active"){
            throw new UnauthorizedError("Invalid credentials")
        }

        const isPassword = await bcrypt.compare(password,user.password);
        if(!isPassword) throw new UnauthorizedError("Invalid credentials");
        
        const token = jwt.sign(
            {userId : user._id,role : user.role},
            process.env.JWTSECRET!,
            {expiresIn : "1d"},
        );

        return {
            userId : user._id,
            token,
        }
    };

    async refreshAccessToken(refreshToken : string) : Promise <string> {
        const {userId} = verifyRefreshToken(refreshToken);

        const user = await this.userRepository.findById(userId);

        if(!user) throw new UnauthorizedError("Invalid refresh token");
        
        if(user.status !== "active") throw new ForbiddenError("User is not active")
        const accessToken = signAccessToken({
            userId : user._id.toString(),
            role : user.role,
        });

        return accessToken;
    }
}