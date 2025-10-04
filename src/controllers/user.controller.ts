import { HTTPSTATUS } from "../config/http-config";
import { asyncHandler } from "../middlewares/async-handler.middlewares";

export const getCurrentUserController = asyncHandler(
    async (req,res)=>{
        const userid = req.user?._id
        const user = await getCurrentUserService(userid)

        return res.status(HTTPSTATUS.OK).json({
            message:'User fetch successFully',
            user
        })
    }
)