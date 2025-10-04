import { HTTPSTATUS } from "../config/http-config";
import { asyncHandler } from "../middlewares/async-handler.middlewares";
import { createWorkspaceService } from "../services/workspace.service";
import { createWorkspaceSchema } from "../validation/workspace.validation";

export const createWorkspaceController = asyncHandler(
    async (req,res)=>{
        const data = createWorkspaceSchema.parse(req.body)
        
        const userId = req.user?._id as string


        const workspace = await createWorkspaceService({
            userId,
            ...data
        })

        return res.status(HTTPSTATUS.OK).json({
            message:'create workspace successFully',
            workspace: workspace
        })
    }
)