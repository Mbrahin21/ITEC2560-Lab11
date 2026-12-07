const express = require('express')
const router = express.Router()
const Feedback = require('../models/feedback')

// Import Gemini for feedback categorization
const categorizeFeedback = require('../services/gemini')

// Home page
router.get('/', function(req, res, next) {
    res.render('index', {
        title: 'Feedback app',
        author: 'Mosataf Ahmed'
    })
})

// Display the student feedback form
router.get('/feedback-form', function(req, res, next) {
    res.render('student_feedback_form')
})

// Handle submitted student feedback
router.post('/submit-feedback', async function(req, res, next) {
    const formData = req.body

    try {
        // Extract submitted information
        const { name, email, comments } = formData

        // Convert yes/no into a boolean
        const current_student = formData['current-student'] === 'yes'

        // INSERT: Save feedback to the database first
        const feedback = await Feedback.create({
            name: name || null,
            email: email || null,
            current_student,
            comments,
            department: null
        })

        // UPDATE: Categorize feedback using Gemini
        try {
            const department = await categorizeFeedback(comments)
            await feedback.update({ department })

        } catch (error) {
            // Preserve saved feedback if Gemini fails
            console.error('Gemini categorization failed:', error.message)
        }

        // Display confirmation page
        return res.render('thank_you', { ...formData })

    } catch (error) {
        // Pass database errors to Express
        next(error)
    }
})

// Admin page
router.get('/admin', async function(req, res, next) {
    try {
        // SELECT: Retrieve all feedback, newest first
        const feedback = await Feedback.findAll({
            order: [['createdAt', 'DESC']],
            raw: true
        })

        // Display feedback on the admin page
        res.render('admin', { feedback })

    } catch (error) {
        next(error)
    }
})

module.exports = router