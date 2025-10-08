import mongoose, { Document } from 'mongoose';
import { generateInviteCode } from '../utils/uuid';

export interface WorkspaceDoc extends Document {
    name: string;
    description?: string;
    owner: mongoose.Types.ObjectId; // 用户ID
    inviteCode: string; // 邀请码
    createdAt: Date;
    updatedAt: Date;
}

const workspaceSchema = new mongoose.Schema<WorkspaceDoc>({
    name: { type: String, required: true },
    description: { type: String, default: '' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    inviteCode: { type: String, required: true, unique: true,default:generateInviteCode },
}, { timestamps: true });


workspaceSchema.methods.resetInviteCode = function() {
    this.inviteCode = generateInviteCode();
}

const WorkspaceModel = mongoose.model<WorkspaceDoc>('Workspace', workspaceSchema);

export default WorkspaceModel;
