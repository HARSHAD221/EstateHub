import {z} from "zod";

export const signupSchema = z.object({
    name : z.string().min(2,"Name must be atleast 2 characters"),
    email : z.string().email("Invalid email format"),
    phone : z.string().length(10),
    password : z.string().min(6,"Password must be 6 characters"),
});

export const verifyOtpSchema  = z.object({
    user_id : z.string().min(1,"User id is required"),
    otp : z.string().length(6,"OTP must be 6 digits"),
});

export const loginSchema = z.object({
    email : z.string().email("Invalid email format"),
    password : z.string().min(6,"Password must be 6 characters"),
});

export const googleSignupSchema = z.object({
    name : z.string().min(2),
    email : z.email(),
    role : z.enum(["buyer","seller"]),
});