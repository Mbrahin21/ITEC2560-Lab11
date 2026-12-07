const request = require('supertest')
const app = require('../app')
const sequelize = require('../models/index')
const Feedback = require('../models/feedback')

// fake the gemini response so we dont need an api key
jest.mock('../services/gemini', () =>
    jest.fn(async () => 'Technology Support')
)

beforeAll(async () => {
    // make sure we are not using the real database
    if (sequelize.getDialect() !== 'sqlite' ||
        !sequelize.options.storage.endsWith('/test_feedback.sqlite')) {
        throw new Error('wrong test database')
    }

    await sequelize.sync()
})

beforeEach(async () => {
    // clear old test feedback before each test
    await Feedback.destroy({ where: {} })
})

afterAll(async () => {
    // close the database when tests are finished
    await sequelize.close()
})

// check that the home page loads and shows my name
test('home page shows developer name', async () => {
    const res = await request(app).get('/')
    expect(res.status).toBe(200)
    expect(res.text).toContain('Mosataf Ahmed')
})

// check that submitted feedback actually gets saved
test('valid feedback is saved', async () => {
    const res = await request(app)
        .post('/submit-feedback')
        .type('form')
        .send({
            name: 'Test Student',
            email: 'test@example.com',
            'current-student': 'yes',
            comments: 'Campus wifi is slow'
        })

    expect(res.status).toBe(200)

    const feedback = await Feedback.findOne()
    expect(feedback).not.toBeNull()
    expect(feedback.name).toBe('Test Student')
    expect(feedback.email).toBe('test@example.com')
    expect(feedback.current_student).toBe(true)
    expect(feedback.comments).toBe('Campus wifi is slow')
    expect(feedback.department).toBe('Technology Support')
})

// make sure empty comments dont get saved
test('empty feedback is rejected', async () => {
    const res = await request(app)
        .post('/submit-feedback')
        .type('form')
        .send({
            'current-student': 'yes',
            comments: ''
        })

    expect(res.status).toBe(500)
    expect(await Feedback.count()).toBe(0)
})

// check that admin can see saved feedback
test('admin page displays feedback', async () => {
    await Feedback.create({
        name: 'Test Student',
        current_student: true,
        comments: 'Need better wifi'
    })

    const res = await request(app).get('/admin')
    expect(res.status).toBe(200)
    expect(res.text).toContain('Need better wifi')
})

// check what admin sees when nobody submitted feedback
test('admin page shows empty message', async () => {
    const res = await request(app).get('/admin')
    expect(res.status).toBe(200)
    expect(res.text).toContain('No feedback yet.')
})
