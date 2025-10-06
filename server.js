
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './backend/config/db.js'
import contactRoutes from './backend/routes/contactRoutes.js'
import userRoutes from './backend/routes/userRoutes.js'

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to DressStore application.' })
})

app.use('/api/contacts', contactRoutes)
app.use('/api/users', userRoutes)

const PORT = process.env.PORT || 8080

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
}).catch(err => {
  console.error('Failed to start server:', err)
})
