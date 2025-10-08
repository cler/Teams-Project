import { z } from 'zod'

// 通用的 MongoDB ObjectId 验证器
export const objectIdSchema = z.string()
    .trim()
    .min(1, { message: 'ID is required' })
    .regex(/^[0-9a-fA-F]{24}$/, { message: 'Invalid ObjectId format' })

export const nameSchema = z.string().trim().min(1,{
    message: 'Name is Required'
}).max(255)

export const descSchema = z.string().trim().optional()

export const createWorkspaceSchema = z.object({
    name:nameSchema,
    description:descSchema
})

export const updateWorkspaceSchema = z.object({
    name:nameSchema,
    description:descSchema
})

export const workspaceIdSchema = objectIdSchema.refine(
    (val) => val,
    { message: 'Invalid Workspace ID' }
)

export const changeWorkspaceMemberRoleSchema = z.object({
    memberId:objectIdSchema,
    roleId:objectIdSchema
})