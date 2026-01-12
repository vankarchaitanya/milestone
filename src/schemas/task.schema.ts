import {z} from "zod";

export const taskSchema = z.object({
    taskId: z.number(),
    taskName: z.string(),
    description: z.string(),
    frequency: z.string(),
    createdDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Invalid date format",
    }),
    startDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Invalid date format",
    }),
    dueDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Invalid date format", 
    }),
    isCompleted: z.boolean(),
    userId: z.number(),
});

export type Task = z.infer<typeof taskSchema>;