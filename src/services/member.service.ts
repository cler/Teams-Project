import mongoose from "mongoose"
import MemberModel from "../models/member.model"
import { BadRequestException } from "../utils/appError"
import { ErrorCodeEnum } from "../enums/error-code.enum"
import WorkspaceModel from "../models/workspace.model"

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