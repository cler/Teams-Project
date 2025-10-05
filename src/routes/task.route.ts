import { Router } from "express"
import { createTaskController, deleteTaskForProjectController, getAllTaskForProjectController, getSingleTaskForProjectController, updateTaskController } from "../controllers/task.controller"

const taskRouter = Router()

taskRouter.post("/project/:workspaceId/workspace/:projectId/create",createTaskController)
taskRouter.put("/:workspaceId/project/:projectId/workspace/:taskId/update",updateTaskController)
taskRouter.get("/workspace/:workspaceId/all",getAllTaskForProjectController)
taskRouter.get("/:workspaceId/project/:projectId/workspace/:taskId",getSingleTaskForProjectController)
taskRouter.delete("/:workspaceId/workspace/:taskId/delete",deleteTaskForProjectController)

export default taskRouter