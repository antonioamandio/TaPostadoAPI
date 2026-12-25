import { ValidationError } from '../errors/ValidationError.js'

export function errorHandler(error, req, res, next) {
    if (res.headersSent) {
        return next(error)
    }

    if (error instanceof ValidationError) {
        return res.status(400).json({
            success: false,
            message: error.message,
        })
    }

    console.error(error)

    return res.status(500).json({
        success: false,
        message: 'Internal server error.',
    })
}
