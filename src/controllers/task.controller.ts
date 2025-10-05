import { asyncHandler } from "../middlewares/async-handler.middlewares";
import { Permissions } from "../enums/role.enum";
import { roleGuard } from "../utils/roleGuard";
import { projectIdschema } from "../validation/project.validation";
import { workspaceIdSchema } from "../validation/workspace.validation";
import { getMemberRoleByWorkspaceIdService } from "../services/member.service";
import { createTaskSchema, taskIdSchema, updateTaskSchema } from "../validation/task.validation";
import { createTaskService, deleteTaskService, getAllTasksService, getSingleTaskForProjectService, updateTaskService } from "../services/task.service";
import { HTTPSTATUS } from "../config/http-config";
import { pageSchema } from "../validation/page.validation";


export const createTaskController = asyncHandler(async (req,res)=>{
    const workspaceId = workspaceIdSchema.parse(req.params.workspaceId)
    const projectId = projectIdschema.parse(req.params.projectId)

    const body = createTaskSchema.parse(req.body)

    const userId = req.user?._id
    const { roleName } = await getMemberRoleByWorkspaceIdService(userId, workspaceId)
    roleGuard(roleName, [Permissions.CREATE_TASK])

    const task = await createTaskService(body,projectId,workspaceId,userId)

    return res.status(HTTPSTATUS.OK).json({
        message: "Task created successfully",
        task
    })
})


export const updateTaskController = asyncHandler(async (req,res)=>{
    const workspaceId = workspaceIdSchema.parse(req.params.workspaceId)
    const projectId = projectIdschema.parse(req.params.projectId)
    const taskId = taskIdSchema.parse(req.params.taskId)
    const body = updateTaskSchema.parse(req.body)

    const userId = req.user?._id
    const { roleName } = await getMemberRoleByWorkspaceIdService(userId, workspaceId)
    roleGuard(roleName, [Permissions.EDIT_TASK]);

    const updateTask = await updateTaskService(
      workspaceId,
      projectId,
      taskId,
      body
    );

    return res.status(HTTPSTATUS.OK).json({
        message: "Task updated successfully",
        task: updateTask,
    });
})


export const getAllTaskForProjectController = asyncHandler(async (req,res)=>{
    const userid = req.user?._id
    const workspaceId = workspaceIdSchema.parse(req.params.workspaceId)

    const filters = {
        projectId: req.query.projectId as string | undefined,
        status: req.query.status
          ? (req.query.status as string)?.split(",")
          : undefined,
        priority: req.query.priority
          ? (req.query.priority as string)?.split(",")
          : undefined,
        assignedTo: req.query.assignedTo
          ? (req.query.assignedTo as string)?.split(",")
          : undefined,
        keyword: req.query.keyword as string | undefined,
        dueDate: req.query.dueDate as string | undefined,
      };

      const page = pageSchema.parse(req.query)

      
    const { roleName } = await getMemberRoleByWorkspaceIdService(userid, workspaceId);
    roleGuard(roleName, [Permissions.VIEW_ONLY]);

    const result = await getAllTasksService(workspaceId, filters, page);

    return res.status(HTTPSTATUS.OK).json({
      message: "All tasks fetched successfully",
      ...result,
    });
})


export const getSingleTaskForProjectController = asyncHandler(async (req,res)=>{
    const workspaceId = workspaceIdSchema.parse(req.params.workspaceId)
    const projectId = projectIdschema.parse(req.params.projectId)
    const taskId = taskIdSchema.parse(req.params.taskId)

    const userId = req.user?._id
    const { roleName } = await getMemberRoleByWorkspaceIdService(userId, workspaceId)
    roleGuard(roleName, [Permissions.VIEW_ONLY]);

    const task = await getSingleTaskForProjectService(workspaceId, projectId, taskId)

    return res.status(HTTPSTATUS.OK).json({
        message: "Task fetched successfully",
        task
    })
})


export const deleteTaskForProjectController = asyncHandler(async (req,res)=>{

    const workspaceId = workspaceIdSchema.parse(req.params.workspaceId)
    const taskId = taskIdSchema.parse(req.params.taskId)

    const userId = req.user?._id
    const { roleName } = await getMemberRoleByWorkspaceIdService(userId, workspaceId)
    roleGuard(roleName, [Permissions.DELETE_TASK]);

    await deleteTaskService(workspaceId, taskId);

    return res.status(HTTPSTATUS.OK).json({
      message: "Task deleted successfully",
    });
})
