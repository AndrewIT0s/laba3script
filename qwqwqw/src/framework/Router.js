const url = require('url')

class Router {
  constructor() {
    this.routes = []
  }

  register(method, path, handler) {
    this.routes.push({ method, path, handler })
  }

  handle(req, res) {
    const parsedUrl = url.parse(req.url, true)
    req.query = parsedUrl.query

    for (const route of this.routes) {
      if (route.method !== req.method) continue

      const params = this.match(route.path, parsedUrl.pathname)
      if (params) {
        req.params = params
        return route.handler(req, res)
      }
    }

    res.status(404).send('Not Found')
  }

  match(routePath, requestPath) {
    const r = routePath.split('/')
    const p = requestPath.split('/')

    if (r.length !== p.length) return null

    const params = {}
    for (let i = 0; i < r.length; i++) {
      if (r[i].startsWith(':')) {
        params[r[i].slice(1)] = p[i]
      } else if (r[i] !== p[i]) {
        return null
      }
    }
    return params
  }
}

module.exports = Router
