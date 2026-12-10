import 'dotenv/config'
import http from 'http'
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import { Server } from 'socket.io'
import { postsRoutes } from './routes/posts.js'
import authRoutes from './routes/auth.js'
import { eventRoutes } from './routes/events.js'

const app = express()
const server = http.createServer(app)
const PORT = process.env.PORT || 3000

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
})

app.set('io', io)

app.use(cors())
app.use(express.json())
eventRoutes(app)
postsRoutes(app)
app.use('/api/v1/auth', authRoutes)

io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id)
  socket.on('disconnect', () => {
    console.log('Socket disconnected:', socket.id)
  })
})

const dbUri = process.env.DATABASE_URL

mongoose
  .connect(dbUri)
  .then(() => {
    console.log('Connected to MongoDB Atlas successfully!')
    server.listen(PORT, () => {
      console.log(`Server is running live on http://localhost:${PORT}`)
    })
  })
  .catch((err) => console.error('MongoDB connection error:', err))

export { server, io }
export default app