import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

// Import the auth routes
import authRoutes from './routes/authRoutes'
// Import the user routes
import userRoutes from './routes/userRoutes'
// Import the board routes
import boardRoutes from './routes/boardRoutes'
// Import the column routes
import columnRoutes from './routes/columnRoutes'
// Import the task routes
import taskRoutes from './routes/taskRoutes'

// Here goes the routes
app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)
app.use('/api', boardRoutes)
app.use('/api', columnRoutes)
app.use('/api/tasks', taskRoutes)

// Swagger
import swaggerUi from 'swagger-ui-express'
import swaggerSpec from './swagger/swagger'

// Serve the Swagger documentation
if (process.env.NODE_ENV === 'development') {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
}

// Example route
app.get('/', (req, res) => {
  res.send('Hello World! 👋')
})

export default app