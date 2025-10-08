import { Request,Response,NextFunction } from 'express'
import { UnauthorizedException } from '../utils/appError';

export const isAuth = (req:Request,res:Response,next:NextFunction) => {
    if(!req.user || !req.user._id){
        throw new UnauthorizedException("UnAuthorize. Please login try again")
    }
    
    next()
} 