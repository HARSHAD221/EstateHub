import { Router } from "express";
import { validate } from "../middlewares/validate.middleware";
import { verifyOtpSchema } from "../validators/user.validator";
import { AuthController } from "../controllers/implementations/auth.controller";
import { AuthService } from "../services/implementations/auth.service";
import { OtpService } from "../services/implementations/otp.service";
import { UserRepository } from "../repositories/implementations/user.repository";
import { OtpRepository } from "../repositories/implementations/otp.repository";

const router = Router();

const otpRepository = new OtpRepository();
const userRepository = new UserRepository();
const otpService = new OtpService(otpRepository);
const authService = new AuthService(otpService,userRepository);
const authController = new AuthController(authService);

router.post(
    "/verify-otp",
    validate(verifyOtpSchema),
    authController.verifyUser.bind(authController)
);

export default router;
