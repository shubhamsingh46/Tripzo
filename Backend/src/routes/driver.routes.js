const express = require('express')
const router = express.Router()
const { body } = require('express-validator')
const driverController = require('../controllers/driver.controller')
const authMiddleware = require('../middlewares/auth.middleware')

/**
 * @api post('/register') 
 * @description It is api for Driver registration
 */
router.post('/register', 
    [
        body('email').isEmail().withMessage('Invalid Email'),
        body('fullname.firstname').isLength({min : 3}).withMessage('Password must be atleast 8 character long'),
        body('password').isLength({min : 8}).withMessage('Color must be atleast three character long'),
        body('vehicle.color').isLength({min : 3}).withMessage('Plate must be atleast three character long'),
        body('vehicle.capacity').isInt({min : 1}).withMessage('Capacity must be atleast 1'),
        body('vehicle.vehicleType').isIn(['car', 'auto', 'motorcycle']).withMessage('Invalid Vehicle'),
    ],
    driverController.registerDriver
)

/**
 * @api post('/login') 
 * @description It is api for Driver login 
 */
router.post('/login',
    [
        body('email').isEmail().withMessage('Invalid Email'),
        body('password').isLength({min : 8}).withMessage('Password must be atleast 8 character'),  
    ],
    driverController.loginDriver  
)

/**
 * @api get('/logout') 
 * @description It is api for Driver logout
 */
router.get('/logout', authMiddleware.authDriver, driverController.logoutDriver)

/**
 * @api get('/profile') 
 * @description It is api for Driver logout
 */
router.get('/profile', authMiddleware.authDriver, driverController.getDriverProfile)



module.exports = router