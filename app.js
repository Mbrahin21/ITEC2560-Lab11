const express = require('express')
const path = require('path')
const bodyParser = require('body-parser')
const indexRouter = require('./routes/index')

// create the express app
const app = express()

// read data from the form
app.use(bodyParser.urlencoded({ extended: false }))

// load css and static files
app.use(express.static(path.join(__dirname, 'public')))

// set up handlebars for the pages
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'hbs')

// connect the routes
app.use('/', indexRouter)

// show an error page if something goes wrong
app.use(function(err, req, res, next) {
    console.error(err.stack)
    res.status(500).render('error')
})

// export the app so we can test it
module.exports = app
