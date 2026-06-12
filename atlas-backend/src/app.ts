
import Fastify, { type FastifyInstance } from 'fastify'
import { newsRoutes } from './modules/news/news.routes.js'

const app: FastifyInstance = Fastify({
  logger: true
})

// Define your routes
app.get('/', async (request, reply) => {
  return { hello: 'world' }
})

app.get('/health', async (request, reply) => {
  return { status: 'OK' }
})

// Module routes
app.register(newsRoutes)

export { app }