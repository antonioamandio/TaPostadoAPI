import { errorResponse } from '../utils/ApiResponse.js'

import { ValidationError } from '../errors/ValidationError.js'
import { ConflictError } from '../errors/ConflictError.js'

export function errorHandler(error, req, res, next) {
    if (res.headersSent) {
        return next(error)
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

    console.error(error)

    return res
        .status(500)
        .json(errorResponse('Internal server error', 'INTERNAL_ERROR'))
}
