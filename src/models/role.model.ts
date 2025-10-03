import mongoose, { Document } from "mongoose";
import { Permissions, PermissionType, RoleEnum, RoleType } from "../enums/role.enum";
import { RolePermissions } from "../utils/role-permission";
    
export interface RoleDoc extends Document {
    name: RoleType;
    permissions: Array<PermissionType>;
}

const roleSchema = new mongoose.Schema<RoleDoc>({
    name: { type: String, enum: Object.values(RoleEnum), required: true, unique: true },
    permissions: { type: [String], enum: Object.values(Permissions), 
        default: function(this: RoleDoc) {
            return RolePermissions[this.name] || [];
        }
    }
}, { timestamps: true });


const RoleModel = mongoose.model<RoleDoc>('Role', roleSchema);

export default RoleModel;