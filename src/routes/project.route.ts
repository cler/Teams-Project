import { Router } from 'express'
import { createProjectController, deleteProjectController, getProjectAnalyticsController, getProjectByIdController, getProjectInWorkspaceController, updateProjectController } from '../controllers/project.controller'

const projectRouter = Router()

projectRouter.post("/workspace/:workspaceId/create",createProjectController)
projectRouter.get("/workspace/:workspaceId/all",getProjectInWorkspaceController)
projectRouter.put("/:workspaceId/workspace/:projectId/update",updateProjectController)
projectRouter.get("/:workspaceId/workspace/:projectId",getProjectByIdController)
projectRouter.delete("/:workspaceId/workspace/:projectId/delete",deleteProjectController)
projectRouter.get("/:workspaceId/workspace/:projectId/analytics",getProjectAnalyticsController)
export default projectRouter