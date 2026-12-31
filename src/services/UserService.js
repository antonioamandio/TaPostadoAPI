import argon2 from 'argon2'

import {
    createUserSchema,
    updateUserSchema,
    loginUserSchema,
} from '../schemas/UserSchema.js'

import { ValidationError } from '../errors/ValidationError.js'
import { ConflictError } from '../errors/ConflictError.js'
import { NotFoundError } from '../errors/NotFoundError.js'
import { UnauthorizedError } from '../errors/UnauthorizedError.js'

export class UserService {
    #userRepository

    constructor(userRepository) {
        this.#userRepository = userRepository
    }

    async login(data) {
        const result = loginUserSchema.safeParse(data)

        if (!result.success) {
            const details = result.error.issues.map(issue => ({
                field: issue.path[0] ?? 'body',
                message: issue.message,
            }))

            throw new ValidationError('Request validation failed', details)
        }

        const user = await this.#userRepository.findByEmail(result.data.email)

        if (
            !user ||
            !(await argon2.verify(user.password, result.data.password))
        ) {
            throw new UnauthorizedError('Invalid email or password')
        }

        return user
    }

    async create(data) {
        const result = createUserSchema.safeParse(data)

        if (!result.success) {
            const details = result.error.issues.map(issue => ({
                field: issue.path[0] ?? 'body',
                message: issue.message,
            }))

            throw new ValidationError('Request validation failed', details)
        }

        const existingUser = await this.#userRepository.findByEmail(
            result.data.email,
        )

        if (existingUser) {
            const details = [
                {
                    field: 'email',
                    message: 'Email is already in use',
                },
            ]

            throw new ConflictError(
                'A user is already using this email',
                details,
            )
        }

        const passwordHash = await argon2.hash(result.data.password, {
            type: argon2.argon2id,
        })

        return this.#userRepository.create({
            ...result.data,
            password: passwordHash,
        })
    }

    async findAll() {
        return this.#userRepository.findAll()
    }

    async findByEmail(email) {
        const user = await this.#userRepository.findByEmail(
            email.trim().toLowerCase(),
        )

        if (!user) {
            throw new NotFoundError('User not found', [
                {
                    field: 'email',
                    message: 'There is no user with the provided email address',
                },
            ])
        }

        return user
    }

    async findById(id) {
        const user = await this.#userRepository.findById(id)

        if (!user) {
            throw new NotFoundError('User not found', [
                {
                    field: 'id',
                    message: 'There is no user with the provided id',
                },
            ])
        }

        return user
    }

    async update(id, data) {
        await this.findById(id)

        const result = updateUserSchema.safeParse(data)

        if (!result.success) {
            const details = result.error.issues.map(issue => ({
                field: issue.path[0] ?? 'body',
                message: issue.message,
            }))

            throw new ValidationError('Request validation failed', details)
        }

        if (result.data.email) {
            const existingUser = await this.#userRepository.findByEmail(
                result.data.email,
            )

            if (existingUser && existingUser.id !== id) {
                throw new ConflictError('A user is already using this email', [
                    {
                        field: 'email',
                        message: 'Email is already in use',
                    },
                ])
            }
        }

        const updateData = { ...result.data }

        if (updateData.password !== undefined) {
            updateData.password = await argon2.hash(updateData.password, {
                type: argon2.argon2id,
            })
        }

        return this.#userRepository.update(id, updateData)
    }

    async delete(id) {
        await this.findById(id)

        return this.#userRepository.delete(id)
    }
}
