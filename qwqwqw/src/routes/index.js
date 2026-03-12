const fs = require('fs')
const path = require('path')

const moviesPath = path.join(__dirname, '../data/movies.json')
const cinemasPath = path.join(__dirname, '../data/cinemas.json')

const read = p => JSON.parse(fs.readFileSync(p))
const write = (p, d) => fs.writeFileSync(p, JSON.stringify(d, null, 2))

module.exports = app => {

  app.get('/movies', (req, res) => {
    res.json(read(moviesPath))
  })

  app.get('/movies/:id', (req, res) => {
    const movie = read(moviesPath).find(m => m.id == req.params.id)
    if (!movie) return res.status(404).send('Movie not found')
    res.json(movie)
  })

  app.post('/movies', (req, res) => {
    const data = read(moviesPath)
    const movie = { id: Date.now(), ...req.body }
    data.push(movie)
    write(moviesPath, data)
    res.status(201).json(movie)
  })

  app.put('/movies/:id', (req, res) => {
    const data = read(moviesPath)
    const index = data.findIndex(m => m.id == req.params.id)
    if (index === -1) return res.status(404).send('Movie not found')

    data[index] = { id: data[index].id, ...req.body }
    write(moviesPath, data)
    res.json(data[index])
  })

  app.patch('/movies/:id', (req, res) => {
    const data = read(moviesPath)
    const movie = data.find(m => m.id == req.params.id)
    if (!movie) return res.status(404).send('Movie not found')

    Object.keys(req.body).forEach(k => {
      movie[k] = req.body[k]
    })

    write(moviesPath, data)
    res.json(movie)
  })

  app.delete('/movies/:id', (req, res) => {
    const data = read(moviesPath).filter(m => m.id != req.params.id)
    write(moviesPath, data)
    res.send('Deleted')
  })

  app.get('/cinemas', (req, res) => {
    res.json(read(cinemasPath))
  })

  app.get('/cinemas/:id', (req, res) => {
    const cinema = read(cinemasPath).find(c => c.id == req.params.id)
    if (!cinema) return res.status(404).send('Cinema not found')
    res.json(cinema)
  })

  app.post('/cinemas', (req, res) => {
    const data = read(cinemasPath)
    const cinema = { id: Date.now(), ...req.body }
    data.push(cinema)
    write(cinemasPath, data)
    res.status(201).json(cinema)
  })

  app.put('/cinemas/:id', (req, res) => {
    const data = read(cinemasPath)
    const index = data.findIndex(c => c.id == req.params.id)
    if (index === -1) return res.status(404).send('Cinema not found')

    data[index] = { id: data[index].id, ...req.body }
    write(cinemasPath, data)
    res.json(data[index])
  })

  app.patch('/cinemas/:id', (req, res) => {
    const data = read(cinemasPath)
    const cinema = data.find(c => c.id == req.params.id)
    if (!cinema) return res.status(404).send('Cinema not found')

    Object.assign(cinema, req.body)
    write(cinemasPath, data)
    res.json(cinema)
  })

  app.delete('/cinemas/:id', (req, res) => {
    const data = read(cinemasPath).filter(c => c.id != req.params.id)
    write(cinemasPath, data)
    res.send('Deleted')
  })
}
