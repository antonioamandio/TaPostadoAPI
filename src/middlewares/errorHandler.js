import { ValidationError } from '../errors/ValidationError.js'
import { errorResponse } from '../utils/ApiResponse.js'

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

    console.error(error)

    return res
        .status(500)
        .json(errorResponse('Internal server error', 'INTERNAL_ERROR'))
}
