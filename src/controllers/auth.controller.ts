import { asyncHandler } from "../middlewares/async-handler.middlewares";
import appConfig from "../config/app-config";

export const googleLoginCallback = asyncHandler(async (req,res)=> {
    const currentWorkspace = req.user?.currentWorkspace;

    if(!currentWorkspace) {
        return res.redirect(`${appConfig.FRONTEND_GOOGLE_CALLBACK_URL}?status=failed`);
    }

    return res.redirect(`${appConfig.FRONTEND_URL}/workspaces/${currentWorkspace}`);
})