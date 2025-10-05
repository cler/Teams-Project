import { z } from "zod";

export const pageSchema = z.object({
    pageSize:z.number().min(1).default(10),
    pageNumber:z.number().min(1).default(1)
})


export type PageType = z.infer<typeof pageSchema>