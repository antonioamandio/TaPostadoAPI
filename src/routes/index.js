import { Router } from 'express'
import { userRouter } from './UserRoute.js'
import { postRouter } from './PostRoute.js'
import { commentRouter } from './CommentRoute.js'
import { successResponse } from '../utils/ApiResponse.js'

const rootRouter = Router()

// Endpoint to test API connection
rootRouter.get('/health', (req, res) => {
    return res.status(200).json(successResponse('Server is running', []))
})

rootRouter.use('/users', userRouter)
rootRouter.use('/posts', postRouter)
rootRouter.use('/comments', commentRouter)

export { rootRouter as router }
