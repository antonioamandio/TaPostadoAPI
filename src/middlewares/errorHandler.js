import { errorResponse } from '../utils/ApiResponse.js'

import { ValidationError } from '../errors/ValidationError.js'
import { ConflictError } from '../errors/ConflictError.js'
import { NotFoundError } from '../errors/NotFoundError.js'
import { UnauthorizedError } from '../errors/UnauthorizedError.js'

export function errorHandler(error, req, res, next) {
    if (res.headersSent) {
        return next(error)
    }

    if (error.type === 'entity.parse.failed') {
        return res
            .status(400)
            .json(errorResponse('Invalid JSON body', 'INVALID_JSON'))
    }

    if (error instanceof ValidationError) {
        return res
            .status(400)
            .json(
                errorResponse(error.message, 'VALIDATION_ERROR', error.details),
            )
    }

    if (error instanceof ConflictError) {
        return res
            .status(409)
            .json(errorResponse(error.message, 'CONFLICT_ERROR', error.details))
    }

    if (error instanceof NotFoundError) {
        return res
            .status(404)
            .json(
                errorResponse(error.message, 'NOT_FOUND_ERROR', error.details),
            )
    }

    if (error instanceof UnauthorizedError) {
        return res
            .status(401)
            .json(errorResponse(error.message, 'UNAUTHORIZED_ERROR'))
    }

    return res
        .status(500)
        .json(errorResponse('Internal server error', 'INTERNAL_ERROR'))
}
