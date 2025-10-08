import mongoose,{ Document } from "mongoose";
import { RoleDoc } from "./role.model";

export interface MemberDoc extends Document {
    userId: mongoose.Types.ObjectId; // 用户ID
    workspaceId: mongoose.Types.ObjectId; // 工作空间ID
    role: RoleDoc; // 角色
    joinedAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

const memberSchema = new mongoose.Schema<MemberDoc>({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
    role: { type: mongoose.Schema.Types.ObjectId, ref: 'Role', required: true },
    joinedAt: { type: Date, default: Date.now },
}, { timestamps: true });

const MemberModel = mongoose.model<MemberDoc>('Member', memberSchema);
export default MemberModel;