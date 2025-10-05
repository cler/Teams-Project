import { HTTPSTATUS } from "../config/http-config";
import { Permissions } from "../enums/role.enum";
import { asyncHandler } from "../middlewares/async-handler.middlewares";
import { getMemberRoleByWorkspaceIdService } from "../services/member.service";
import { changeWorkspaceMemberRoleService, createWorkspaceService, deleteWorkspaceService, getAllWorkspaceUserIsMemberService, getWorkspaceAnalyticsService, getWorkspaceByIdService, getWorkspaceMembersService, updateWorkspaceService } from "../services/workspace.service";
import { changeWorkspaceMemberRoleSchema, createWorkspaceSchema, workspaceIdSchema } from "../validation/workspace.validation";
import { roleGuard } from "../utils/roleGuard";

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


export const getWorkspaceMembersController = asyncHandler(
    async (req,res)=>{
        const workspaceId = workspaceIdSchema.parse(req.params.workspaceId);
        const userId = req.user?._id

        const { roleName } = await getMemberRoleByWorkspaceIdService(userId,workspaceId)

        roleGuard(roleName,[Permissions.VIEW_ONLY])

        const { members, roles } = await getWorkspaceMembersService(workspaceId);

        return res.status(HTTPSTATUS.OK).json({
          message: "Workspace members retrieved successfully",
          members,
          roles,
        });

    }
)


export const getWorkspaceAnalyticsController = asyncHandler(
    async (req,res)=>{
        const workspaceId = workspaceIdSchema.parse(req.params.workspaceId);
        const userId = req.user?._id

        const { roleName } = await getMemberRoleByWorkspaceIdService(userId,workspaceId)
        roleGuard(roleName,[Permissions.VIEW_ONLY])

        const analytics = await getWorkspaceAnalyticsService(workspaceId)

        return res.status(HTTPSTATUS.OK).json({
            message:'get workspace analytics successFully',
            analytics: analytics
        })
    }
)

export const changeWorkspaceMemberRoleController = asyncHandler(
    async (req,res)=>{
        const workspaceId = workspaceIdSchema.parse(req.params.workspaceId);
        const userId = req.user?._id
        const data = changeWorkspaceMemberRoleSchema.parse(req.body)

        const { roleName } = await getMemberRoleByWorkspaceIdService(userId,workspaceId)
        roleGuard(roleName,[Permissions.CHANGE_MEMBER_ROLE])

        const member = await changeWorkspaceMemberRoleService(workspaceId,data.memberId,data.roleId)

        return res.status(HTTPSTATUS.OK).json({
            message:'change workspace member role successFully',
            member: member
        })
    }
)


export const updateWorkspaceController = asyncHandler(
    async (req,res)=>{
        const workspaceId = workspaceIdSchema.parse(req.params.workspaceId);
        const userId = req.user?._id
        const { roleName } = await getMemberRoleByWorkspaceIdService(userId,workspaceId)
        roleGuard(roleName,[Permissions.EDIT_WORKSPACE])

        const workspace = await updateWorkspaceService(workspaceId,req.body)

        return res.status(HTTPSTATUS.OK).json({
            message:'update workspace successFully',
            workspace: workspace
        })
    }
)

export const deleteWorkspaceController = asyncHandler(
    async (req,res)=>{
        const workspaceId = workspaceIdSchema.parse(req.params.workspaceId);
        const userId = req.user?._id
        const { roleName } = await getMemberRoleByWorkspaceIdService(userId,workspaceId)
        roleGuard(roleName,[Permissions.DELETE_WORKSPACE])

        const { currentWorkspace } = await deleteWorkspaceService(
            workspaceId,
            userId
          );

        return res.status(HTTPSTATUS.OK).json({
            message:'delete workspace successFully',
            currentWorkspace: currentWorkspace
        })
    }
)