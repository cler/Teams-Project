import { Permissions, PermissionType, RoleEnum } from '../enums/role.enum';
import { BadRequestException } from "./appError"
import { RolePermissions } from './role-permission';


export const roleGuard = (roleName:keyof typeof RolePermissions,permissions:PermissionType[]) => {
    
    const rolePermissions = RolePermissions[roleName]

    const hasPermission = permissions.every(permission => rolePermissions.includes(permission))

    if(!hasPermission){
        throw new BadRequestException('you are not authorized to access this resource')
    }
}