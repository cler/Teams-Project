import mongoose from "mongoose"
import MemberModel from "../models/member.model"
import { BadRequestException, NotFoundException } from "../utils/appError"
import { ErrorCodeEnum } from "../enums/error-code.enum"
import WorkspaceModel from "../models/workspace.model"
import RoleModel from "../models/role.model"
import { RoleEnum } from "../enums/role.enum"

export const getMemberRoleByWorkspaceIdService = async (userId:string,workspaceId:string) => {
    
    const workspace = await WorkspaceModel.findById(workspaceId).exec()
    if(!workspace){
        throw new BadRequestException('workspace not found',ErrorCodeEnum.AUTH_UNAUTHORIZED_ACCESS)
    }  
    
    const member = await MemberModel.findOne({workspaceId,userId}).populate('role').exec()

    if(!member){
        throw new BadRequestException('unAuthorized in this workspace',ErrorCodeEnum.AUTH_UNAUTHORIZED_ACCESS)
    }

    return {
        roleName: member.role.name,
    }
}

export const joinWorkspaceByInviteService = async (
    userId: string,
    inviteCode: string
  ) => {
    // Find workspace by invite code
    const workspace = await WorkspaceModel.findOne({ inviteCode }).exec();
    if (!workspace) {
      throw new NotFoundException("Invalid invite code or workspace not found");
    }
  
    // Check if user is already a member
    const existingMember = await MemberModel.findOne({
      userId,
      workspaceId: workspace._id,
    }).exec();
  
    if (existingMember) {
      throw new BadRequestException("You are already a member of this workspace");
    }
  
    const role = await RoleModel.findOne({ name: RoleEnum.MEMBER });
  
    if (!role) {
      throw new NotFoundException("Role not found");
    }
  
    // Add user to workspace as a member
    const newMember = new MemberModel({
      userId,
      workspaceId: workspace._id,
      role: role._id,
      joinedAt: new Date(),
    });
    await newMember.save();
  
    return { workspaceId: workspace._id, role: role.name };
  };