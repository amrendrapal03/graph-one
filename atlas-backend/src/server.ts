// src/server.ts
import dotenv from 'dotenv'
dotenv.config() 
import { app } from './app.js' // Note the .js extension if using NodeNext/ES Modules
import { connectDB, disconnectDB } from './config/db.js'

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000

const start = async () => {
  try {
    // Connect to Postgres/Neon BEFORE starting the API server
    await connectDB()

    await app.listen({ port: PORT, host: '0.0.0.0' })
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}
// Handle termination signals (e.g., Ctrl+C, Docker stop, Cloud hosting restarts)
const signals: NodeJS.Signals[] = ['SIGINT', 'SIGTERM']
for (const signal of signals) {
  process.on(signal, async () => {
    app.log.info(`Received ${signal}, closing application...`)
    
    await app.close()     // Stop accepting incoming HTTP requests
    await disconnectDB()  // Disconnect cleanly from Neon
    
    process.exit(0)
  })
}

start()

start().then(res=> {
  console.log(`Server started at `,app.server.address());
  console.log("http://localhost:3000");
})