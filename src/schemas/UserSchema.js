import { z } from 'zod'

export const loginUserSchema = z
    .object({
        email: z
            .string({ error: 'Email is required' })
            .trim()
            .min(1, { error: 'Email is required' })
            .toLowerCase()
            .pipe(
                z.email({
                    error: 'Email must be a valid email address',
                }),
            ),

        password: z
            .string({ error: 'Password is required' })
            .refine(value => value.trim().length > 0, {
                error: 'Password is required',
            }),
    })
    .strict()

export const createUserSchema = z.object({
    name: z
        .string({ error: 'Name is required' })
        .trim()
        .min(1, { error: 'Name is required' })
        .pipe(
            z.string().min(2, {
                error: 'Name must be at least 2 characters',
            }),
        ),

    email: z
        .string({ error: 'Email Address is required' })
        .trim()
        .toLowerCase()
        .pipe(z.email({ error: 'Email must be a valid email address' })),

    password: z
        .string({ error: 'Password is required' })
        .refine(value => value.trim().length > 0, {
            error: 'Password is required',
        })
        .pipe(
            z.string().min(8, {
                error: 'Password must be at least 8 characters',
            }),
        ),
})

export const updateUserSchema = createUserSchema
    .partial()
    .strict()
    .refine(data => Object.keys(data).length > 0, {
        error: 'At least one field must be provided',
    })
