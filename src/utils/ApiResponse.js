export function successResponse(message, data) {
    return {
        success: true,
        message,
        data,
        error: null,
    }
}

export function errorResponse(message, code, details = []) {
    return {
        success: false,
        message,
        data: [],
        error: {
            code,
            details,
        },
    }
}
