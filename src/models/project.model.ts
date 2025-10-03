import mongoose,{ Document,Schema } from "mongoose";

export interface ProjectDoc extends Document {
    name: string;
    description?: string;
    emoji: string;
    workspaceId: mongoose.Types.ObjectId; // 工作空间ID
    createBy: mongoose.Types.ObjectId; // 用户ID
    createdAt: Date;
    updatedAt: Date;
}


const projectSchema = new mongoose.Schema<ProjectDoc>({
    name: { type: String, required: true,trim:true, },
    description: { type: String, default: '',trim:true,required:true },
    emoji: { type: String, required: true, default: '📁',trim:true },
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
    createBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

const projectModel = mongoose.model<ProjectDoc>('Project', projectSchema);

export default projectModel;