import { Router } from 'express'
import { userRouter } from './UserRoute.js'
import { postRouter } from './PostRoute.js'
import { commentRouter } from './CommentRoute.js'

const rootRouter = Router()

// Endpoint to test API connection
rootRouter.get('/health', (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: 'Server is running',
        })
    } catch (error) {
        console.log(error)

        res.status(500).json({
            success: false,
            message: 'Internal server error',
        })
    }
})

rootRouter.use('/users', userRouter)
rootRouter.use('/posts', postRouter)
rootRouter.use('/comments', commentRouter)

export { rootRouter as router }
