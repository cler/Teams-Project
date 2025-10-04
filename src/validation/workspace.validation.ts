import { z } from 'zod'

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

export const workspaceIdSchema = z.string().trim().min(1,{
    message: 'Workspace ID is Required'
})