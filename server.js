const app = require('./app')
const sequelize = require('./models/index')

// use the azure port or 3000 locally
const port = process.env.PORT || 3000

// connect to the database before starting the server
sequelize.sync().then(() => {
    app.listen(port, function() {
        console.log('Express server running on port', port)
    })
}).catch(error => {
    // stop if the database connection fails
    console.error('Database initialization failed:', error)
    process.exit(1)
})
