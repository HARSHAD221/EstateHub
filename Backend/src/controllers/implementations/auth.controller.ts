import { Types } from "mongoose";
import { Request,Response,NextFunction } from "express";
import { AuthService } from "../../services/implementations/auth.service";
import { VerifyOtpReqDto} from "../../dto/auth/verify-otp-request.dto";
import { VerifyOtpResDto } from "../../dto/auth/verify-otp-response.dto";
import { HTTP_STATUS } from "../../constants/http-status.constants";

export class AuthController {
    constructor(
        private readonly authService : AuthService
    ){}

    async verifyUser(req : Request,res : Response,next : NextFunction) {
        try {
            const {user_id : userId,otp} = req.body as VerifyOtpReqDto;

            const result  = await this.authService.verifyUser(
                new Types.ObjectId(userId),
                otp
            );
            
            const response : VerifyOtpResDto = {
                userId : result.userId.toString(),
                status : result.status
            };
            
            res.status(HTTP_STATUS.OK).json({
                success : true,
                data : response,
            })
        } catch (error) {
            next(error);
        }
    };

    async refresh(req : Request,res : Response) {
        const refreshToken = req.cookies?.refreshToken;
        if(!refreshToken){
            return res.status(HTTP_STATUS.UNAUTHORIZED).json({
                success : false
            })
        };

        const accessToken = await this.authService.refreshAccessToken(refreshToken);

        return res.status(HTTP_STATUS.OK).json({accessToken});
    };
}