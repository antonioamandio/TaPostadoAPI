import argon2 from 'argon2'

import { createUserSchema } from '../schemas/UserSchema.js'

import { ValidationError } from '../errors/ValidationError.js'
import { ConflictError } from '../errors/ConflictError.js'

export class UserService {
    #userRepository

    constructor(userRepository) {
        this.#userRepository = userRepository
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
        return this.#userRepository.findByEmail(email)
    }

    async findById(id) {
        return this.#userRepository.findById(id)
    }

    async update(id, data) {
        return this.#userRepository.update(id, data)
    }

    async delete(id) {
        return this.#userRepository.delete(id)
    }
}
