import {z} from "zod";

export const registerSchema = z.object({
    userId: z.number(),
    emailId: z
            .email({message: "Invalid email address"})
            .min(1, {message: "Email is required"})
            .refine((e) => e.endsWith("@gmail.com") || e.endsWith("@yahoo.com") || e.endsWith("@outlook.com"), {
                message: "Email must be a gmail.com, yahoo.com, or outlook.com address",
            })
    ,
    password: z.string().min(8, {message: "Password must be at least 8 characters long"}),
    fullName: z.string().min(1, {message: "Full name is required"}),
    mobileNo: z.string().min(10, {message: "Mobile number must be at least 10 digits long"}),
});


export type Register = z.infer<typeof registerSchema>;


export const loginSchema = z.object({
    emailId: z
            .email({message: "Invalid email address"})
            .min(1, {message: "Email is required"}),
    password: z.string().min(8, {message: "Password must be at least 8 characters long"}),
});
export type Login = z.infer<typeof loginSchema>;