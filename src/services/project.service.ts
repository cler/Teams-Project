import mongoose from "mongoose"
import ProjectModel from "../models/project.model"
import TaskModel from "../models/task.model"
import { BadRequestException, NotFoundException } from "../utils/appError"
import { getWorkspaceByIdService } from "./workspace.service"
import { TaskStatusEnum } from "../enums/task.enum"

export const createProjectService = async (body:{
    emoji?:string,
    name:string,
    description?:string,
},workspaceId:string,userId:string) => {

    const project = await ProjectModel.create({
        ...body,
        workspaceId,
        createBy:userId
    })

    return project
}


export const getProjectInWorkspaceService = async (
    workspaceId:string,
    pageSize:number,
    pageNumber:number
) => {

    const totalCount = await ProjectModel.countDocuments({
        workspaceId
    })

    const skip = (pageNumber - 1 ) * pageSize 
    const projects = await ProjectModel.find({
        workspaceId
    }).skip(skip).limit(pageSize).populate("createBy", "_id name profilePicture")
    .sort({
        createdAt:-1
    })

    console.log("totalCount:", totalCount);
    console.log("pageSize:", pageSize);

    const totalPages = Math.ceil(totalCount / pageSize)

    return {
        projects,
        totalPages,
        totalCount,
        skip
    }
}

export const updateProjectService = async (projectId:string,body:{
    emoji?:string,
    name:string,
    description?:string,
},workspaceId:string,userId:string) => {

    await getWorkspaceByIdService(workspaceId)


    const project = await ProjectModel.findByIdAndUpdate(projectId,body,{
        new:true
    })

    if(!project){
        throw new BadRequestException('Project not found')
    }

    return project
} 

export const getProjectByIdAndWorkspaceIdService = async (
    workspaceId: string,
    projectId: string
  ) => {
    const project = await ProjectModel.findOne({
      _id: projectId,
      workspaceId: workspaceId,
    }).select("_id emoji name description");
  
    if (!project) {
      throw new NotFoundException(
        "Project not found or does not belong to the specified workspace"
      );
    }
  
    return project;
  };


export const deleteProjectService = async (projectId:string,workspaceId:string,userId:string) => {
    const project = await ProjectModel.findByIdAndDelete(projectId)
    if(!project){
        throw new BadRequestException('Project not found')
    }

    await TaskModel.deleteMany({
        project: project._id,
    });

    return project
}

export const getProjectAnalyticsService = async (projectId:string,workspaceId:string) => {

    const project = await ProjectModel.findById(projectId)
    if(!project || project.workspaceId.toString() !== workspaceId){
        throw new BadRequestException('Project not found')
    }

    const currentDate = new Date();
    const taskAnalytics = await TaskModel.aggregate([
        {
            $match: {
                projectId: new mongoose.Types.ObjectId(projectId),
            }
        },
        {
            $facet: {
                totalTasks: [{ $count: "total" }],
                overdueTasks: [{
                    $match: {
                        dueDate: { $lt: currentDate },
                        status: { $ne: TaskStatusEnum.DONE }
                    }
                }, { $count: "total" }],
                completedTasks: [{
                    $match: {
                        status: TaskStatusEnum.DONE,
                    }
                }, { $count: "total" }]
            }
        }
    ])
    console.log("taskAnalytics:", taskAnalytics[0]);
    const _analytics = taskAnalytics[0];

    const analytics = {
      totalTasks: _analytics.totalTasks[0]?.total || 0,
      overdueTasks: _analytics.overdueTasks[0]?.total || 0,
      completedTasks: _analytics.completedTasks[0]?.total || 0,
    };

    return {
        project,
        analytics
    }

}