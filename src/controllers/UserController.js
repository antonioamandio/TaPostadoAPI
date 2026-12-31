import { successResponse } from '../utils/ApiResponse.js'

function toPublicUser(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    }
}

export class UserController {
    #userService

    constructor(userService) {
        this.#userService = userService
    }

    async create(req, res) {
        const user = await this.#userService.create(req.body)

        return res
            .status(201)
            .json(
                successResponse('User created successfully', [
                    toPublicUser(user),
                ]),
            )
    }

    async findAll(req, res) {
        const users = await this.#userService.findAll()
        const publicUsers = users.map(user => toPublicUser(user))

        return res
            .status(200)
            .json(successResponse('Users retrieved successfully', publicUsers))
    }

    async findByEmail(req, res) {
        const { email } = req.params

        const user = await this.#userService.findByEmail(email)

        return res
            .status(200)
            .json(
                successResponse('User retrieved successfully', [
                    toPublicUser(user),
                ]),
            )
    }

    async findById(req, res) {
        const { id } = req.params

        const user = await this.#userService.findById(id)

        return res
            .status(200)
            .json(
                successResponse('User retrieved successfully', [
                    toPublicUser(user),
                ]),
            )
    }

    async update(req, res) {
        const { id } = req.params
        const user = await this.#userService.update(id, req.body)

        return res
            .status(200)
            .json(
                successResponse('User updated successfully', [
                    toPublicUser(user),
                ]),
            )
    }

    async delete(req, res) {
        const { id } = req.params

        await this.#userService.delete(id)

        return res
            .status(200)
            .json(successResponse('User deleted successfully', []))
    }
}
