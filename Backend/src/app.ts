    import express from "express";
    import router from "./routes/dummy.routes";
    import connectDB from "./config/mongoose.config";
    import userRoutes from './routes/user.routes';
    import authroutes from "./routes/auth.routes";
    import cookieParser from "cookie-parser";

    const app = express();

    import { errorHandler } from "./middlewares/error.middleware";

    console.log("Hello World");

    connectDB()

    app.use(express.json());

    app.use(cookieParser());

    app.use('/dummy',router);

    app.use('/api/users',userRoutes);

    app.use('/api/auth',authroutes);

    app.get('/',(req,res) => {
        res.send('Hello world!')
    })

    app.use(errorHandler)

    export default app;
