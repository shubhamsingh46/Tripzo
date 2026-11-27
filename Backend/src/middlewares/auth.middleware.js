const userModel = require('../models/user.model')
const driverModel = require('../models/driver.model')
const blacklistTokenModel = require('../models/blacklistToken.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const authUser = async (req, res, next) => {
  const token = req.cookies?.token || req.headers.authorization?.split(' ')[1]

  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  const isBlacklisted = await blacklistTokenModel.findOne({ token })
  if (isBlacklisted) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await userModel.findById(decoded._id)

    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    req.user = user
    return next()
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
}

const authDriver = async (req, res, next) => {
  const token = req.cookies?.token || req.headers.authorization?.split(' ')[1]

  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  const isBlacklisted = await blacklistTokenModel.findOne({ token })
  if (isBlacklisted) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const driver = await driverModel.findById(decoded._id)

    if (!driver) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    req.driver = driver
    return next()
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
}

module.exports = { authUser, authDriver }