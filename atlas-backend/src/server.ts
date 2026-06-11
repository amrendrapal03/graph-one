// src/server.ts
import { app } from './app.js' // Note the .js extension if using NodeNext/ES Modules

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000

const start = async () => {
  try {
    await app.listen({ port: PORT, host: '0.0.0.0' })
    // The logger option in app.ts automatically handles the startup console message
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()

start().then(res=> {
  console.log(`Server started at `,app.server.address());
  console.log("http://localhost:3000");
})