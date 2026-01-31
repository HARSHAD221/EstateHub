import dotenv from 'dotenv';

dotenv.config();

if(!process.env.JWT_ACCESS_SECRET || !process.env.JWT_REFRESH_SECRET){
    throw new Error("JWT secrets are not defined in environment variables")
};
if(!process.env.MONGO_URI){
    throw new Error("MONGO_URI is not defined in environment variables")
};

export const env = {
    PORT : Number(process.env.PORT) || 3000,
    NODE_ENV : process.env.NODE_ENV || "development",
    MONGO_URI : process.env.MONGO_URI || "",
    JWT_ACCESS_SECRET : process.env.JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRET : process.env.JWT_REFRESH_SECRET,
};

