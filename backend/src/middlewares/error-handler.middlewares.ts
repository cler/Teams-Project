import { ErrorRequestHandler,Request,Response } from "express";
import { HTTPSTATUS } from "../config/http-config";
import { AppError } from "../utils/appError";
import { ZodError } from "zod";
import { ErrorCodeEnum } from "../enums/error-code.enum";

const formatZodError = (res:Response,err:ZodError) => {

  const errors = err.issues.map((e)=>{
    return {
      field:e.path.join("."),
      message: e.message
    }
  })

  return res.status(HTTPSTATUS.BAD_REQUEST).json({
    message:"Validate failed",
    errors,
    errorCode: ErrorCodeEnum.VALIDATION_ERROR
  })

}



export const errorHandler:ErrorRequestHandler = (error, req: Request, res: Response, next) => {

  console.error(`ERROR_PATH:${req.path},Error: ${error}`);

  if(error instanceof ZodError){
    console.log('zodError')
    return formatZodError(res,error)
  }

  if (error instanceof SyntaxError) {
    return res.status(HTTPSTATUS.BAD_REQUEST).json({
      message: "Invalid JSON format. Please check your request body.",
    });
  }


  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message,
      errorCode: error.errorCode,
    });
  }

  return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
    message: "Internal Server Error",
    error: error?.message || "Unknow error occurred",
  });
}