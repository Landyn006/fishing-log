
const request = require('supertest')
const Database = require('better-sqlite3')
const path = require('path')
const fs = require('fs')

// Create a separate temporary database for testing.
const testDbPath = path.join(__dirname, 'test-fishing-log.db')

process.env.DB_PATH = testDbPath

const { app, db } = require('./server')

describe('Fishing Log API', () => {
  beforeEach(() => {
    db.prepare('DELETE FROM catches').run()
    db.prepare('DELETE FROM trips').run()
  })

  afterAll(() => {
    db.close()

    if (fs.existsSync(testDbPath)) {
      fs.unlinkSync(testDbPath)
    }

    delete process.env.DB_PATH
  })

  test('GET / returns API status', async () => {
    const response = await request(app).get('/')

    expect(response.status).toBe(200)
    expect(response.body.message).toBe(
      'Fishing Log API is running!'
    )
  })

  test('GET /api/trips returns an empty list initially', async () => {
    const response = await request(app).get('/api/trips')

    expect(response.status).toBe(200)
    expect(response.body).toEqual([])
  })

  test('POST /api/trips creates a fishing trip', async () => {
    const response = await request(app)
      .post('/api/trips')
      .send({
        date: '2026-12-14',
        location: 'Lake Murray'
      })

    expect(response.status).toBe(201)
    expect(response.body.location).toBe('Lake Murray')
    expect(response.body.date).toBe('2026-12-14')
  })

  test('POST /api/trips rejects missing information', async () => {
    const response = await request(app)
      .post('/api/trips')
      .send({
        date: '2026-12-14',
        location: ''
      })

    expect(response.status).toBe(400)
    expect(response.body.error).toBe(
      'Date and location are required.'
    )
  })

  test('POST /api/catches creates a fish catch', async () => {
    const trip = await request(app)
      .post('/api/trips')
      .send({
        date: '2026-12-14',
        location: 'Lake Murray'
      })

    const response = await request(app)
      .post('/api/catches')
      .send({
        trip_id: trip.body.id,
        species: 'Bass',
        weight: 4.5,
        length: 18
      })

    expect(response.status).toBe(201)
    expect(response.body.species).toBe('Bass')
    expect(response.body.weight).toBe(4.5)
    expect(response.body.length).toBe(18)
  })

  test('POST /api/catches rejects an invalid trip', async () => {
    const response = await request(app)
      .post('/api/catches')
      .send({
        trip_id: 99999,
        species: 'Bass'
      })

    expect(response.status).toBe(404)
    expect(response.body.error).toBe('Fishing trip not found.')
  })

  test('GET /api/catches returns saved catches', async () => {
    const trip = await request(app)
      .post('/api/trips')
      .send({
        date: '2026-12-14',
        location: 'Lake Murray'
      })

    await request(app)
      .post('/api/catches')
      .send({
        trip_id: trip.body.id,
        species: 'Bass',
        weight: 4.5,
        length: 18
      })

    const response = await request(app).get('/api/catches')

    expect(response.status).toBe(200)
    expect(response.body).toHaveLength(1)
    expect(response.body[0].species).toBe('Bass')
    expect(response.body[0].location).toBe('Lake Murray')
  })
})
