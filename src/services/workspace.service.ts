import mongoose from "mongoose"
import { RoleEnum } from "../enums/role.enum"
import RoleModel from "../models/role.model"
import UserModel from "../models/user.model"
import WorkspaceModel from "../models/workspace.model"
import MemberModel from "../models/member.model"
import { BadRequestException } from "../utils/appError"


export const createWorkspaceService = async (data:{
    userId:string,
    name:string,
    description?:string
}) => {
    const {userId,name,description} = data
    const user = await UserModel.findById(data.userId)

    if(!user){
        throw new Error('User not found')
    }

    const owner = await RoleModel.findOne({name:RoleEnum.OWNER})
    if(!owner){
        throw new Error('Owner role not config!')
    }

    const session = await mongoose.startSession()
    try{
        session.startTransaction()
        const [workspace] = await WorkspaceModel.create([{
            name,
            description,
            owner:user._id,
        }], { session })

        await MemberModel.create([{
            workspaceId:workspace._id,
            userId:user._id,
            role:owner._id,
            joinedAt:new Date()
        }], { session })

        user.currentWorkspace = workspace._id as mongoose.Types.ObjectId
        await user.save({ session })
        
        await session.commitTransaction()
        return workspace
    }catch (err) {
        await session.abortTransaction()
        console.log('create workspace err:',err)
        throw err
    }finally {
        session.endSession()
    }

}


export const getAllWorkspaceUserIsMemberService = async (userId:string) => {
    const members = await MemberModel.find({userId:new mongoose.Types.ObjectId(userId)}).populate('workspaceId').exec()

    const workspaces = members.map(member => {
        return member.workspaceId
    })

    return workspaces
}

export const getWorkspaceByIdService = async (workspaceId:string) => {
    
    const workspace = await WorkspaceModel.findById(workspaceId).exec()
    if(!workspace){
        throw new BadRequestException('workspace not found')
    }    

    const member = await MemberModel.find({workspaceId}).populate('role')

    const workspaceData = {
        ...workspace.toObject(),
        members: member
    }

    return {
        workspace: workspaceData
    }
}