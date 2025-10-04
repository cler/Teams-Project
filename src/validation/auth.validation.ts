import { z } from 'zod'

const emailSchema = z.string().email("invalid Email address").min(1).max(255)
const passwdSchema = z.string().min(6).max(255)

export const regSchema = z.object({
    name:z.string().trim().min(1).max(255),
    email:emailSchema,
    password:passwdSchema
})

export const loginSchema = z.object({
    email:emailSchema,
    password:passwdSchema
})