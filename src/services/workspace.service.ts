import mongoose from "mongoose"
import { RoleEnum } from "../enums/role.enum"
import RoleModel from "../models/role.model"
import UserModel from "../models/user.model"
import WorkspaceModel from "../models/workspace.model"
import MemberModel from "../models/member.model"
import { BadRequestException, NotFoundException } from "../utils/appError"
import TaskModel from "../models/task.model"
import { TaskStatusEnum } from "../enums/task.enum"
import ProjectModel from "../models/project.model"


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
    } catch (err) {
        await session.abortTransaction()
        console.log('create workspace err:', err)
        throw err
    } finally {
        await session.endSession()  // ✅ 添加 await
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


export const getWorkspaceMembersService = async (workspaceId:string) => {

    const members = await MemberModel.find({workspaceId}).populate("userId","name email profilePicture")
    .populate("role","name").lean()

    const roles = await RoleModel.find({},{name:1,_id:1}).select("-permissions").lean()

    return {members,roles}
}


export const getWorkspaceAnalyticsService = async (workspaceId:string) => {
    const currentDate = new Date()

    // 总任务数
    const taskCounts = await TaskModel.countDocuments({workspace: workspaceId})

    // 逾期任务 = 未完成 + 截止日期已过
    const overdueTasks = await TaskModel.countDocuments({
        workspace: workspaceId,
        dueDate: {$lt: currentDate},           // 截止日期 < 今天
        status: {$ne: TaskStatusEnum.DONE}     // 状态 ≠ 已完成
    })

    // 已完成任务
    const completedTasks = await TaskModel.countDocuments({
        workspace: workspaceId,
        status: TaskStatusEnum.DONE
    })

    // 进行中任务
    const inProgressTasks = await TaskModel.countDocuments({
        workspace: workspaceId,
        status: TaskStatusEnum.IN_PROGRESS
    })

    return {
        totalTasks: taskCounts,
        overdueTasks,
        completedTasks,
        inProgressTasks
    }
}

export const changeWorkspaceMemberRoleService = async (workspaceId:string,memberId:string,roleId:string) => {
    const workspace = await WorkspaceModel.findById(workspaceId)
    if(!workspace){
        throw new BadRequestException('workspace not found')
    }

    const role = await RoleModel.findById(roleId)
    if(!role){
        throw new BadRequestException('role not found')
    }
    
    const member = await MemberModel.findOne({workspaceId,userId:memberId})
    if(!member){
        throw new BadRequestException('member not found')
    }

    member.role = role
    await member.save()
    return member
}


export const updateWorkspaceService = async (workspaceId:string,data:{
    name:string,
    description:string
}) => {
    const {name,description} = data
    const workspace = await WorkspaceModel.findByIdAndUpdate(workspaceId,{name,description},{new:true})
    if(!workspace){
        throw new BadRequestException('workspace not found')
    }
    return workspace
}


export const deleteWorkspaceService = async (workspaceId:string,userId:string) => {
    const session = await mongoose.startSession()
    try {
        session.startTransaction()
        const workspace = await WorkspaceModel.findById(workspaceId).session(session);
        
        if (!workspace) {
            throw new NotFoundException("Workspace not found");
        }

        if(workspace.owner.toString() !== userId){
            throw new BadRequestException('You are not the owner of this workspace')
        }

        // ✅ 在事务中统计工作空间数量
        const WorkspaceCount = await WorkspaceModel.countDocuments({
            owner: userId
        }).session(session);

        if(WorkspaceCount === 1){
            throw new BadRequestException('You cannot delete the last workspace')
        }

        const user = await UserModel.findById(userId).session(session)

        // 删除所有相关数据
        await Promise.all([
            MemberModel.deleteMany({workspaceId}, {session}),
            TaskModel.deleteMany({workspace: workspaceId}, {session}),
            ProjectModel.deleteMany({workspaceId}, {session}),
        ])

        // Update the user's currentWorkspace if it matches the deleted workspace
        if (user?.currentWorkspace?.equals(workspaceId)) {
            const memberWorkspace = await MemberModel.findOne({ userId }).session(session);
            // Update the user's currentWorkspace
            user.currentWorkspace = memberWorkspace ? memberWorkspace.workspaceId : null;
            await user.save({ session });
        }

        await workspace.deleteOne({session})
        await session.commitTransaction()

        return {
            currentWorkspace: user?.currentWorkspace
        }
    }catch (err) {
        console.error('delete workspace err:',err)
        await session.abortTransaction()
        throw err
    }finally {
        await session.endSession()
    }
}