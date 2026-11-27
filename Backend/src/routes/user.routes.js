const { body } = require('express-validator')
const express = require('express')
const userController = require('../controllers/user.controller')
const authMiddleware = require('../middlewares/auth.middleware')
const router = express.Router()

/**
 * @api post('/register') 
 * @description It is api for user registration
 */
router.post('/register',
    [
        body('email').isEmail().withMessage('Invalid Email'),
        body('fullname.firstname').isLength({min : 3}).withMessage('First name must atleast three character.'),
        body('password').isLength({min : 8}).withMessage('Password must be atleast 8 character')
    ],
    userController.registerUser
)

/**
 * @api post('/login') 
 * @description It is api for user login
 */
router.post('/login', 
    [
        body('email').isEmail().withMessage('Invalid Email.'),
        body('password').isLength({min : 8}).withMessage('Password must be atleast 8 character'),
    ],
    userController.loginUser
)

/**
 * @api get('/profile') 
 * @description It is api for user to get user profile
 */
router.get('/profile', authMiddleware.authUser, userController.getUserProfile)

/**
 * @api get('/logout') 
 * @description It is api for user logout
 */
router.get('/logout', authMiddleware.authUser, userController.logoutUser)
module.exports = router




