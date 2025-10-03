import { ErrorRequestHandler,Request,Response } from "express";
import { HTTPSTATUS } from "../config/http-config";


export const errorHandler:ErrorRequestHandler = (err, req: Request, res: Response, next) => {

    console.error(`ERROR_PATH:${req.path},Error: ${err}`);

    if(err instanceof SyntaxError) {
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
            message: 'Invalid JSON payload',
            error: process.env.NODE_ENV === 'production' ? {} : err.stack,
        });
    }



    const statusCode = err.statusCode || HTTPSTATUS.INTERNAL_SERVER_ERROR;
    const message = err.message || 'Internal Server Error';
    res.status(statusCode).json({
        message,
        error: process.env.NODE_ENV === 'production' ? {} : err.stack,
    });
}