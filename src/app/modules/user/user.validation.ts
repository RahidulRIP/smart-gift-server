import { z } from 'zod';

const userValidationSchema = z.object({
  body: z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    role: z.enum(['USER', 'ADMIN']).optional(),
    status: z.enum(['IN-PROGRESS', 'BLOCKED']).optional(),
  }),
});

export const UserValidation = {
  userValidationSchema,
};