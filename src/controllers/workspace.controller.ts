import { HTTPSTATUS } from "../config/http-config";
import { asyncHandler } from "../middlewares/async-handler.middlewares";
import { getMemberRoleByWorkspaceIdService } from "../services/meber.service";
import { createWorkspaceService, getAllWorkspaceUserIsMemberService, getWorkspaceByIdService } from "../services/workspace.service";
import { createWorkspaceSchema, workspaceIdSchema } from "../validation/workspace.validation";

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

export const getAllWorkspaceUserIsMemberController = asyncHandler(
    async (req,res)=>{
        const userId = req.user?._id as string

        const workspaces = await getAllWorkspaceUserIsMemberService(userId)

        return res.status(HTTPSTATUS.OK).json({
            message:'get all workspace user is member successFully',
            workspaces: workspaces
        })
    }
)

export const getWorkspaceByIdController = asyncHandler(
    async (req,res)=>{
        const userid = req.user?._id
        const  workspaceId = workspaceIdSchema.parse(req.params.id);

        await getMemberRoleByWorkspaceIdService(userid,workspaceId)

        const workspace = await getWorkspaceByIdService(workspaceId)

        
        return res.status(HTTPSTATUS.OK).json({
            message:'get workspace by id successFully',
            workspace: workspace
        })
    }
)