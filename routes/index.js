const express = require('express')
const router = express.Router()
const Feedback = require('../models/feedback')

// bringing gemini in so it can sort the feedback
const categorizeFeedback = require('../services/gemini')

// home page
router.get('/', function(req, res, next) {
    res.render('index', {title: 'Feedback app', author: 'Clara'})
})

// showing the student feedback form
router.get('/feedback-form', function(req, res, next) {
    res.render('student_feedback_form')
})

// handling the feedback when someone submits it
router.post('/submit-feedback', async function(req, res, next) {
    const formData = req.body

    try {
        // grabbing what the student submitted
        const { name, email, comments } = formData

        // turning yes/no into true/false so sqlite saves 1 or 0
        const current_student = formData['current-student'] === 'yes'

        // asking gemini which department should handle this
        const department = await categorizeFeedback(comments)

        // saving the feedback with gemini's answer, finally lol
        await Feedback.create({
            name: name || null,
            email: email || null,
            current_student,
            comments,
            department
        })

        // saved it, now show the thank you page
        return res.render('thank_you', { ...formData })

    } catch (error) {
        // if gemini or sqlite breaks, dont pretend it worked
        next(error)
    }
})

// admin page, all the feedback in one spot
router.get('/admin', async function(req, res, next) {
    try {
        // pulling everything we saved in sqlite
        const feedback = await Feedback.findAll({
            order: [['createdAt', 'DESC']],
            raw: true
        })

        // sending the data to the admin page
        res.render('admin', { feedback })

    } catch (error) {
        // something broke, let express handle it
        next(error)
    }
})

module.exports = router