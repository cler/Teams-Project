import { Router } from "express";
import { joinWorkspaceController } from "../controllers/member.controller";

const memberRoutes = Router();

memberRoutes.post("/invite/workspace/:inviteCode/join", joinWorkspaceController);

export default memberRoutes;