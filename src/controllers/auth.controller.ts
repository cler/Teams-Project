import { asyncHandler } from "../middlewares/async-handler.middlewares";
import appConfig from "../config/app-config";
import { regSchema } from "../validation/auth.validation";
import { HTTPSTATUS } from "../config/http-config";
import { registerUserService } from "../services/auth.service";

export const googleLoginCallback = asyncHandler(async (req,res)=> {
    const currentWorkspace = req.user?.currentWorkspace;

    if(!currentWorkspace) {
        return res.redirect(`${appConfig.FRONTEND_GOOGLE_CALLBACK_URL}?status=failed`);
    }

    return res.redirect(`${appConfig.FRONTEND_URL}/workspaces/${currentWorkspace}`);
})


export const registerController = asyncHandler(async (req,res)=>{
    const body = regSchema.parse(req.body)
    await registerUserService(body)

    return res.status(HTTPSTATUS.CREATED).json({
        message:'User create successfully'
    })
})