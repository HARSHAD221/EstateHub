import mongoose from "mongoose";

import { env } from "../config/env.config";

import logger from "../utils/logger.util";

const connectDB = async () : Promise <void> => {
    try {
        await mongoose.connect(env.MONGO_URI as string);
        logger.info('MongoDB connected successfully'); 
    } catch (error) {
        logger.error('MongoDB connection error :' + (error as Error).message);
        process.exit(1);
    }
};

export default connectDB;