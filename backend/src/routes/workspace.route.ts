import { Router } from 'express'
import { changeWorkspaceMemberRoleController, createWorkspaceController, deleteWorkspaceController, getAllWorkspaceUserIsMemberController, getWorkspaceAnalyticsController, getWorkspaceByIdController, getWorkspaceMembersController, updateWorkspaceController } from '../controllers/workspace.controller'

const workspaceRoute = Router()

workspaceRoute.post("/create/new",createWorkspaceController)
workspaceRoute.get("/all",getAllWorkspaceUserIsMemberController)
workspaceRoute.get("/:id",getWorkspaceByIdController)
workspaceRoute.get("/members/:workspaceId",getWorkspaceMembersController)
workspaceRoute.get("/analytics/:workspaceId",getWorkspaceAnalyticsController)
workspaceRoute.put("/update/:workspaceId",updateWorkspaceController)
workspaceRoute.put("/change/member/role/:workspaceId",changeWorkspaceMemberRoleController)
workspaceRoute.delete("/delete/:workspaceId",deleteWorkspaceController)
export default workspaceRoute