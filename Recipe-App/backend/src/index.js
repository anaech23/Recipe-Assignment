import 'dotenv/config'
import { server } from './app.js'

const PORT = process.env.PORT || 3000

server.listen(PORT, () => {
  console.log(`Server is running live on http://localhost:${PORT}`)
})
