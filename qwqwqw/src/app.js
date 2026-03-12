const Application = require('./framework/Application')
const bodyParser = require('./framework/bodyParser')
const routes = require('./routes')

const app = new Application()

app.use(bodyParser)
routes(app)

const PORT = 3000

app.listen(PORT, () => {
  console.log(`Server started: http://localhost:${PORT}`)
  console.log(`Movies: http://localhost:${PORT}/movies`)
  console.log(`Cinemas: http://localhost:${PORT}/cinemas`)
})
