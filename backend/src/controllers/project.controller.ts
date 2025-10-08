import { HTTPSTATUS } from "../config/http-config";
import { Permissions } from "../enums/role.enum";
import { asyncHandler } from "../middlewares/async-handler.middlewares";
import { getMemberRoleByWorkspaceIdService } from "../services/member.service";
import { createProjectService, deleteProjectService, getProjectAnalyticsService, getProjectByIdAndWorkspaceIdService, getProjectInWorkspaceService, updateProjectService } from "../services/project.service";
import { roleGuard } from "../utils/roleGuard";
import { pageSchema } from "../validation/page.validation";
import { createProjectSchema, projectIdschema, updateProjectSchema } from "../validation/project.validation";
import { workspaceIdSchema } from "../validation/workspace.validation";


export const createProjectController = asyncHandler(async (req,res)=>{
    const body = createProjectSchema.parse(req.body)
    const workspaceId = workspaceIdSchema.parse(req.params.workspaceId)

    const userId = req.user?._id

    const { roleName } = await getMemberRoleByWorkspaceIdService(userId,workspaceId)
    roleGuard(roleName,[Permissions.CREATE_PROJECT])

    const project = await createProjectService(body,workspaceId,userId)

    return res.status(HTTPSTATUS.CREATED).json({
        message: "Project created successfully",
        project,
      });

})


export const getProjectInWorkspaceController = asyncHandler(async (req,res)=>{
  const workspaceId = workspaceIdSchema.parse(req.params.workspaceId)
  const page = pageSchema.parse(req.query)
    
  const userId = req.user?._id
  const { roleName } = await getMemberRoleByWorkspaceIdService(userId,workspaceId)
  roleGuard(roleName,[Permissions.VIEW_ONLY])

  const { pageSize, pageNumber } = page

  const { projects, totalPages, totalCount, skip } = await getProjectInWorkspaceService(workspaceId,page.pageSize,page.pageNumber)
  return res.status(HTTPSTATUS.OK).json({
    message: "Projects fetched successfully",
    projects,
    pagination: {
        totalCount,
        pageSize,
        pageNumber,
        totalPages,
        skip,
        limit: pageSize,
    },
  })

})

export const updateProjectController = asyncHandler(async (req,res)=>{
    const workspaceId = workspaceIdSchema.parse(req.params.workspaceId)
    const projectId = projectIdschema.parse(req.params.projectId)
    
    const body = updateProjectSchema.parse(req.body)

    const userId = req.user?._id
    const { roleName } = await getMemberRoleByWorkspaceIdService(userId,workspaceId)
    roleGuard(roleName,[Permissions.EDIT_PROJECT])

    const project = await updateProjectService(projectId,body,workspaceId,userId)
    
    return res.status(HTTPSTATUS.OK).json({
        message: "Project updated successfully",
        project
    })
})


export const getProjectByIdController = asyncHandler(async (req,res)=>{
    const workspaceId = workspaceIdSchema.parse(req.params.workspaceId)
    const projectId = projectIdschema.parse(req.params.projectId)
    console.log(workspaceId,projectId)
    const userId = req.user?._id
    const { roleName } = await getMemberRoleByWorkspaceIdService(userId,workspaceId)
    roleGuard(roleName,[Permissions.VIEW_ONLY])
    
    const project = await getProjectByIdAndWorkspaceIdService(workspaceId,projectId)

    return res.status(HTTPSTATUS.OK).json({
        message: "Project fetched successfully",
        project
    })
})

export const deleteProjectController = asyncHandler(async (req,res)=>{
    const workspaceId = workspaceIdSchema.parse(req.params.workspaceId)
    const projectId = projectIdschema.parse(req.params.projectId)
    
    const userId = req.user?._id
    const { roleName } = await getMemberRoleByWorkspaceIdService(userId,workspaceId)
    roleGuard(roleName,[Permissions.DELETE_PROJECT])

    const project = await deleteProjectService(projectId,workspaceId,userId)
    return res.status(HTTPSTATUS.OK).json({
        message: "Project deleted successfully",
        project
    })
})

export const getProjectAnalyticsController = asyncHandler(async (req,res)=>{
    const workspaceId = workspaceIdSchema.parse(req.params.workspaceId)
    const projectId = projectIdschema.parse(req.params.projectId)
    
    const userId = req.user?._id
    const { roleName } = await getMemberRoleByWorkspaceIdService(userId,workspaceId)
    roleGuard(roleName,[Permissions.VIEW_ONLY])

    const {
        project,
        analytics
    } = await getProjectAnalyticsService(projectId,workspaceId)
    return res.status(HTTPSTATUS.OK).json({
        message: "Project analytics fetched successfully",
        project,
        analytics
    })
})