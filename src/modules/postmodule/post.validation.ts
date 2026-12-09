import z from "zod"

export const MAX_POST_FILES = 5

export const createpostSchema = {
    body: z.strictObject({
        content: z.string().min(1).max(5000).optional(),
        availability: z.coerce.number().min(0).max(2).optional(),
        allowComments: z.enum(["true", "false"]).optional(),
        tags: z.string().optional()
    })
}

export type createpostdata = z.infer<typeof createpostSchema.body>