import express from 'express'
import dotenv from 'dotenv'
import { createServer } from 'http'
import { Server } from 'socket.io'
import jwt from 'jsonwebtoken'

import connectDB from './database/mongodb.js'
import User from './models/User.js'
import authRoutes from './routes/authRoutes.js'
import noteRoutes from './routes/noteRoutes.js'
import errorHandler from './middleware/errorHandler.js'

dotenv.config()

const app = express()

app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/notes', noteRoutes)

app.use(errorHandler)

const httpServer = createServer(app)

const io = new Server(httpServer, {
    cors: {
        origin: '*'
    }
})


io.use((socket, next) => {
    const authToken = socket.handshake.auth?.token
    const headerToken = socket.handshake.headers.authorization

    const token = authToken || (
        headerToken?.startsWith('Bearer ')
            ? headerToken.slice(7)
            : headerToken
    )

    if (!token) {
        return next(new Error('Authentication token missing'))
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        socket.user = decoded

        next()
    } catch (error) {
        console.log('Socket JWT Error:', error.message)
        next(new Error('Invalid or expired token'))
    }
})


io.on('connection', async (socket) => {
    const user = await User.findById(socket.user.id)

    const username = user?.username || 'Unknown User'

    console.log(`User connected: ${username}`)

    // Join the general chat room
    socket.join('general')

    console.log(`${username} joined room general`)

    socket.on('chatMessage', (message) => {
        if (!message || typeof message.text !== 'string' || !message.text.trim()) {
            return
        }

        const chatMessage = {
            sender: username,
            text: message.text.trim(),
            createdAt: new Date()
        }

        console.log(`[general] ${username}: ${chatMessage.text}`)

        io.to('general').emit('newMessage', chatMessage)
    })

    socket.on('disconnect', () => {
        console.log(`User disconnected: ${username}`)
    })
})
const port = process.env.PORT || 5000

connectDB()

httpServer.listen(port, () => {
    console.log(`Server started at port ${port}`)
})
