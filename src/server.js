import express from 'express'
import { router } from './routes/index.js'
import { errorHandler } from './middlewares/errorHandler.js'

const PORT = process.env.PORT || 3333
const app = express()

app.use(express.json())
app.use('/', router)
app.use(errorHandler)

app.listen(PORT, () => {
    console.log(
        `Server running on: ${process.env.URL || 'http://localhost'}:${PORT}`,
    )
})
