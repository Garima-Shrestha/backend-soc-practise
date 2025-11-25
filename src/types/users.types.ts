import {z} from 'zod';

export const UserSchema = z.object({
    id: z.string().min(1, "User ID is required."),
    username: z.string().min(1, "User username is required"),
    email: z.string().min(1, "User email is required"),
    name: z.string().min(1, "User name is required"),
    age: z.number().int().min(1, 'User age is required'),
})

export type User = z.infer<typeof UserSchema>;
