
import Fastify, { type FastifyInstance } from 'fastify'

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

export { app }