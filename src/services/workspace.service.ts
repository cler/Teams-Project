import mongoose from "mongoose"
import { RoleEnum } from "../enums/role.enum"
import RoleModel from "../models/role.model"
import UserModel from "../models/user.model"
import WorkspaceModel from "../models/workspace.model"
import MemberModel from "../models/member.model"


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