const dotenv = require('dotenv')
dotenv.config()
const express = require('express')
const app = express()
const cors = require('cors')
const userRoutes = require('./src/routes/user.routes')
const cookieParser = require('cookie-parser')
const driverRoutes = require('./src/routes/driver.routes')

/**
 * @description Here are all Middlewares 
 */
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
)
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(cookieParser())


/**
 * @api
 * @description It is api for Users routing
 */
app.use('/users', userRoutes)

/**
 * @api
 * @description It is api for Drivers routing
 */
app.use('/drivers', driverRoutes)


module.exports = app