import { Request,Response,NextFunction } from "express";
import { success, ZodError } from "zod";
import { BaseError } from "../common/errors";
import { HTTP_STATUS } from "../constants/http-status.constants";
import logger from "../utils/logger.util";

export const errorHandler = (
    err : unknown,
    req : Request,
    res : Response,
    next : NextFunction
) => {
    logger.error(err);

  if(err instanceof Error){
    logger.error({
      message : err.message,
      stack : err.stack,
      path : req.path,
      method : req.method,
    })
  }else{
    logger.error(err);
  }

  if (err instanceof ZodError) {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: err.issues.map((e) => e.message),
    });
  };
  
  if(err instanceof BaseError){
    if(!err.isOperational) logger.error("NON-OPERATIONAL ERROR DETECTED");
    return res.status(err.statusCode).json({
      success : false,
      message : err.message,
    })
  }
 
    return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        success : false,
        message : "Internal server error"
    });
}