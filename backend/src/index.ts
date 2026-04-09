import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
})

const PORT = process.env.PORT || 3000

// ミドルウェア
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json())

// ヘルスチェック
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

// Socket.io
io.on('connection', (socket) => {
  console.log('クライアント接続:', socket.id)

  socket.on('disconnect', () => {
    console.log('クライアント切断:', socket.id)
  })
})

httpServer.listen(PORT, () => {
  console.log(`サーバー起動: http://localhost:${PORT}`)
})
