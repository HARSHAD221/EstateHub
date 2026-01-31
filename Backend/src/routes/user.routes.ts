import { Router } from "express";

import { validate } from "../middlewares/validate.middleware";

import { signupSchema } from "../validators/user.validator";

import { UserController } from "../controllers/implementations/user.controller";

const router = Router();

const userController = new UserController();

router.post("/register",validate(signupSchema),userController.createUser)

export default router;