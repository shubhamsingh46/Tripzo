const driverModel = require('../models/driver.model')
const driverService = require('../services/driver.service')
const { validationResult } = require('express-validator')
const blacklistTokenModel = require('../models/blacklistToken.model')

const registerDriver = async (req, res) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors : errors.array() })
    }

    const { fullname, email, password, vehicle} = req.body

    const isDriverAlreadyExist = await driverModel.findOne({ email })
    if(isDriverAlreadyExist){
        return res.status(401).json({
            message : 'Email is already Register in the System  '
        })
    }

    const hashedPassword = await driverModel.hashedPassword(password);
    const driver = await driverService.createDriver({
        firstname : fullname.firstname,
        lastname : fullname.lastname,
        email,
        password : hashedPassword,
        color : vehicle.color,
        plate : vehicle.plate,
        capacity : vehicle.capacity,
        vehicleType : vehicle.vehicleType
    })

    const token = await driver.generateAuthToken()
    res.status(201).json({
        token,
        driver,
    })
}

const loginDriver = async (req, res) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
       return res.status(401).json({ errors : errors.array() })
    }
    const { email, password} = req.body

    const driver = await driverModel.findOne({ email }).select('+password')
    if(!driver) {
        return res.status(401).json({
            message : 'Invalid email or password'
        })
    }

    const isMatch = await driver.comparePassword(password)
    if(!isMatch){
        return res.status(401).json({
            message : 'Invalid email or password'
        })
    }

    const token = await driver.generateAuthToken()
    res.cookie('token', token)
    res.status(200).json({
        message : 'Login Successfulyy',
        token,
        driver,
    })
}

const logoutDriver = async (req, res) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.split(' ')[1]
    if (token) {
      await blacklistTokenModel.findOneAndUpdate(
        { token },
        { token },
        { upsert: true }
      )
    }
    res.clearCookie('token')
    res.status(200).json({ message: 'Logout Successfully.' })
  } catch (err) {
    res.status(500).json({ message: 'Logout failed', error: err.message })
  }
}

const getDriverProfile = async (req, res) => {
    const driver = req.driver

    res.status(200).json({
        message : "Driver details fetch Successfully",
        driver,
    })
}


module.exports = {registerDriver, loginDriver, logoutDriver, getDriverProfile}