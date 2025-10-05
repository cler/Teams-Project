import mongoose,{ Document } from "mongoose";
import { TaskStatusEnum, TaskPriorityEnum } from "../enums/task.enum";
import { generateTaskCode } from "../utils/uuid";

export interface TaskDoc extends Document {
    taskCode: string; // 任务编号
    title: string; // 任务标题
    description: string | null; // 任务描述
    projectId: mongoose.Types.ObjectId; // 项目ID
    workspace: mongoose.Types.ObjectId; // 工作空间ID
    createBy: mongoose.Types.ObjectId; // 创建用户ID
    status: TaskStatusEnum; // 任务状态
    priority: TaskPriorityEnum; // 任务优先级
    dueDate: Date | null; // 截止日期
    assignedTo: mongoose.Types.ObjectId | null; // 指派给的用户ID
    createdAt: Date;
    updatedAt: Date;
}

const taskSchema = new mongoose.Schema<TaskDoc>({
    taskCode: { type: String, required: true, unique: true, default: generateTaskCode }, // 任务编号
    title: { type: String, required: true, trim: true },
    description: { type: String, default: null, trim: true },
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
    createBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: Object.values(TaskStatusEnum), default: TaskStatusEnum.TODO },
    priority: { type: String, enum: Object.values(TaskPriorityEnum), default: TaskPriorityEnum.MEDIUM },
    dueDate: { type: Date, default: null },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
}, { timestamps: true });

const TaskModel = mongoose.model<TaskDoc>('Task', taskSchema);

export default TaskModel;