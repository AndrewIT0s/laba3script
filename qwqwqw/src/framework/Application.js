const http = require('http')
const Router = require('./Router')
const errorHandler = require('./errorHandler')

class Application {
  constructor() {
    this.router = new Router()
    this.middlewares = []
    this.server = http.createServer(this._handle.bind(this))
  }

  _handle(req, res) {
    res.send = data => {
      res.end(data)
    }

    res.json = data => {
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(data))
    }

    res.status = code => {
      res.statusCode = code
      return res
    }

    let idx = 0
    const next = () => {
      const mw = this.middlewares[idx++]
      if (mw) mw(req, res, next)
    }

    try {
      next()
      this.router.handle(req, res)
    } catch (e) {
      errorHandler(res, e)
    }
  }

  use(middleware) {
    this.middlewares.push(middleware)
  }

  listen(port, cb) {
    this.server.listen(port, cb)
  }

  get(path, handler) { this.router.register('GET', path, handler) }
  post(path, handler) { this.router.register('POST', path, handler) }
  put(path, handler) { this.router.register('PUT', path, handler) }
  patch(path, handler) { this.router.register('PATCH', path, handler) }
  delete(path, handler) { this.router.register('DELETE', path, handler) }
}

module.exports = Application
