import z from "zod";
export const createcommentSchema = {
    body: z.strictObject({
        content: z.string().min(1).max(2000).optional()
    })
};
