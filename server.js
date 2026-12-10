
import express from 'express'
import dotenv from 'dotenv'

import connectDB from './database/mongodb.js'
// import authRoutes from './routes/authRoutes.js'
// import noteRoutes from './routes/noteRoutes.js'
// import errorHandler from './middleware/errorHandler.js'

dotenv.config()

const app = express()

app.use(express.json())

// app.use('/api/auth', authRoutes)
// app.use('/api/notes', noteRoutes)

// app.use(errorHandler)

const port = process.env.PORT || 5000

connectDB()

app.listen(port, () => {
    console.log(`Server started at port ${port}`)
})